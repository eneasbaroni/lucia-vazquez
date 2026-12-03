/**
 * Sube a Cloudinary todos los videos de una carpeta, ordenados en
 * LV/<artista>, y guarda el link de cada uno en data/cloudinary-videos.json.
 *
 * Credenciales: en .env.local (ya está en .gitignore)
 *   CLOUDINARY_CLOUD_NAME=...
 *   CLOUDINARY_API_KEY=...
 *   CLOUDINARY_API_SECRET=...
 *
 * Es seguro cortarlo y volver a correrlo: lo que ya figura en el JSON
 * no se vuelve a subir.
 *
 * Uso:
 *   npm run upload-videos -- "C:\ruta\a\LV" --dry-run   (muestra carpetas y nombres, no sube nada)
 *   npm run upload-videos -- "C:\ruta\a\LV"
 */
import crypto from "node:crypto";
import fs from "node:fs/promises";
import { openAsBlob } from "node:fs";
import path from "node:path";

const ROOT_FOLDER = "LV";
const VIDEO_EXT = new Set([".mp4", ".mov", ".m4v"]);
const MANIFEST = path.resolve(
    import.meta.dirname,
    "..",
    "data",
    "cloudinary-videos.json",
);

// Nombre de carpeta de Drive (sin el sufijo "-2026…Z-1-001") → carpeta en Cloudinary.
const ARTIST_FOLDERS = {
    ACTC: "actc",
    ARJONA: "ricardo-arjona",
    CDLQ: "caballeros-de-la-quema",
    "David lebon .- esencia lebon": "david-lebon",
    Gsony: "g-sony",
    Lerner: "lerner",
    "Los herrera": "los-herrera",
    "MIKE TOWERS": "myke-towers",
    Palito: "palito-ortega",
    "Pato sosa": "patricia-sosa",
    QLOKURA: "qlokura",
    Seru: "seru-giran",
    Seri: "seru-giran",
    Souiuno: "soui-uno",
    "TIEMPOS DE TERNURA": "tiempos-de-ternura",
    "La mona jimenez un poco de ruido": "la-mona-jimenez",
    "UN POCO DE RUIDO": "un-poco-de-ruido",
    servicios: "servicios",
};

// Subfolders with long or loose names → short Cloudinary folder
// (for servicios, the service slug in data/services.json).
const SUBFOLDERS = {
    "DIREC DE ART": "direccion-de-arte",
    "DISEÑO DE CONT": "diseno-de-contenido",
    "DISEÑO GRAFICO": "diseno-grafico",
    "DISEÑO VISUAL Y PROD DE EVENTOS": "diseno-visual-eventos",
    "Identidad visual": "identidad-visual",
    "Relaciones con Artistas, Coordinación de Hospitality y Producción de Contenidos":
        "hospitality",
};

const args = process.argv.slice(2);
const DRY_RUN = args.includes("--dry-run");
const SOURCE = args.find((arg) => !arg.startsWith("--"));

const slugify = (text) =>
    text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

const listFiles = async (dir) => {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    const nested = await Promise.all(
        entries.map((entry) => {
            const full = path.join(dir, entry.name);
            return entry.isDirectory() ? listFiles(full) : [full];
        }),
    );
    return nested.flat();
};

/** "QLOKURA-20261125T194919Z-1-001\QLOKURA\IMG_1.mp4" → "LV/qlokura" */
const folderFor = (relative) => {
    const parts = relative.split(path.sep).slice(0, -1);
    // Drive zips add a "<name>-<timestamp>" wrapper around "<name>".
    const cleaned = parts
        .map((part) => part.replace(/-\d{8}T\d{6}Z-\d+-\d+$/, "").trim())
        .filter((part, i, all) => i === 0 || part !== all[i - 1]);
    const [artist, ...sub] = cleaned;
    const artistSlug = ARTIST_FOLDERS[artist] ?? slugify(artist);
    const subSlugs = sub.map((part) => SUBFOLDERS[part.normalize("NFC")] ?? slugify(part));
    return [ROOT_FOLDER, artistSlug, ...subSlugs].join("/");
};

const sign = (params, secret) => {
    const toSign = Object.keys(params)
        .sort()
        .map((key) => `${key}=${params[key]}`)
        .join("&");
    return crypto.createHash("sha1").update(toSign + secret).digest("hex");
};

/** Inserts q_auto so the site gets the same optimized delivery as today. */
const deliveryUrl = (secureUrl) =>
    secureUrl.replace("/video/upload/", "/video/upload/q_auto/");

const upload = async (file, folder, publicId, credentials) => {
    const params = {
        folder,
        public_id: publicId,
        overwrite: "false",
        timestamp: String(Math.floor(Date.now() / 1000)),
    };
    const form = new FormData();
    for (const [key, value] of Object.entries(params)) form.append(key, value);
    form.append("api_key", credentials.apiKey);
    form.append("signature", sign(params, credentials.apiSecret));
    form.append("file", await openAsBlob(file), path.basename(file));

    const response = await fetch(
        `https://api.cloudinary.com/v1_1/${credentials.cloudName}/video/upload`,
        { method: "POST", body: form },
    );
    const body = await response.json();
    if (!response.ok) throw new Error(body.error?.message ?? response.statusText);
    return body;
};

const main = async () => {
    if (!SOURCE) {
        console.error('Falta la carpeta. Uso: npm run upload-videos -- "C:\\ruta\\LV" [--dry-run]');
        process.exit(1);
    }

    const credentials = {
        cloudName: process.env.CLOUDINARY_CLOUD_NAME,
        apiKey: process.env.CLOUDINARY_API_KEY,
        apiSecret: process.env.CLOUDINARY_API_SECRET,
    };
    if (!DRY_RUN && Object.values(credentials).some((value) => !value)) {
        console.error("Faltan CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET en .env.local");
        process.exit(1);
    }

    const manifest = JSON.parse(await fs.readFile(MANIFEST, "utf8").catch(() => "{}"));
    const root = path.resolve(SOURCE);
    const videos = (await listFiles(root))
        .filter((file) => VIDEO_EXT.has(path.extname(file).toLowerCase()))
        .sort();

    const failed = [];
    for (const [i, file] of videos.entries()) {
        const relative = path.relative(root, file);
        const key = relative.split(path.sep).join("/");
        const folder = folderFor(relative);
        const publicId = slugify(path.basename(file, path.extname(file)));
        const label = `[${i + 1}/${videos.length}] ${folder}/${publicId}`;

        if (manifest[key]) {
            console.log(`${label}  ya subido`);
            continue;
        }
        if (DRY_RUN) {
            console.log(`${label}  ←  ${key}`);
            continue;
        }

        try {
            const result = await upload(file, folder, publicId, credentials);
            manifest[key] = {
                url: deliveryUrl(result.secure_url),
                publicId: result.public_id,
                width: result.width,
                height: result.height,
                duration: Math.round(result.duration * 10) / 10,
            };
            // Saved after every upload so an interrupted run loses nothing.
            await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 4) + "\n");
            console.log(`${label}  ✓`);
        } catch (error) {
            failed.push(key);
            console.error(`${label}  ERROR: ${error.message}`);
        }
    }

    if (!DRY_RUN) console.log(`\nLinks guardados en ${path.relative(process.cwd(), MANIFEST)}`);
    if (failed.length) {
        console.log(`\nNo se pudieron subir (${failed.length}); volvé a correrlo para reintentar:`);
        failed.forEach((key) => console.log(`  - ${key}`));
    }
};

main();
