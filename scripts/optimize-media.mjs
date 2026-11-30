/**
 * Optimiza fotos y videos de una carpeta para la web, REEMPLAZANDO los
 * originales por la versión optimizada.
 *
 * Fotos (.heic .png .jpg .jpeg)
 *   → JPG sRGB, lado mayor como máximo IMAGE_MAX_SIDE, calidad IMAGE_QUALITY.
 *     Los PNG con transparencia (logos, recortes) siguen siendo PNG.
 *     HEIC y PNG se convierten a .jpg y se borra el original.
 *     Un JPG solo se reemplaza si la versión nueva pesa menos.
 *
 * Videos (.mov .mp4 .m4v)
 *   → MP4 H.264 + AAC (se reproduce en cualquier navegador), entra en un
 *     cuadro de VIDEO_MAX_SIDE (1080×1920 vertical / 1920×1080 horizontal),
 *     máximo 30 fps, "faststart" para que empiece a reproducir enseguida.
 *     Los videos HDR del iPhone se pasan a SDR para que no queden lavados.
 *     Solo se reemplaza si el resultado pesa menos que el original.
 *
 * Es seguro cortarlo y volver a correrlo: cada archivo se escribe primero
 * a un temporal y recién al terminar reemplaza al original, y los videos
 * ya optimizados quedan marcados y se saltean.
 *
 * Uso:
 *   npm run media -- "C:\ruta\a\la\carpeta"            (optimiza)
 *   npm run media -- "C:\ruta\a\la\carpeta" --dry-run  (solo lista qué haría)
 *   npm run media -- "C:\ruta\a\la\carpeta" --videos   (solo videos, p. ej. para retomar)
 */
import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import ffmpegPath from "ffmpeg-static";
import ffprobeStatic from "ffprobe-static";
import heicConvert from "heic-convert";
import sharp from "sharp";

const run = promisify(execFile);

const IMAGE_MAX_SIDE = 2560;
const IMAGE_QUALITY = 85;

const VIDEO_MAX_SIDE = 1920;
const VIDEO_MAX_FPS = 30;
// 18 = casi sin pérdida, 28 = se nota. 23 es el punto dulce para web.
const VIDEO_CRF = 23;
const AUDIO_BITRATE = "128k";
// Marca para reconocer videos ya procesados y no recomprimirlos.
const OPTIMIZED_TAG = "lv-optimized";

const IMAGE_EXT = new Set([".heic", ".png", ".jpg", ".jpeg"]);
const VIDEO_EXT = new Set([".mov", ".mp4", ".m4v"]);

// En Windows, el caché de sharp deja abiertos los archivos leídos.
sharp.cache(false);

const args = process.argv.slice(2);
const DRY_RUN = args.includes("--dry-run");
const VIDEOS_ONLY = args.includes("--videos");
// An existing JPG is only replaced if it gets at least this much lighter,
// so re-running over already-optimized photos doesn't recompress them.
const MIN_JPG_SAVING = 0.1;
const ROOT = args.find((arg) => !arg.startsWith("--"));

const formatMb = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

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

const withExt = (file, ext) =>
    file.slice(0, -path.extname(file).length) + ext;

/** Writes to a temp file first, then swaps it in for the original. */
const replaceWith = async (original, target, writeTemp) => {
    const temp = `${target}.tmp${path.extname(target)}`;
    await writeTemp(temp);
    if (original !== target) await fs.unlink(original);
    await fs.rename(temp, target);
};

// ─── Fotos ────────────────────────────────────────────────────────────

const resizeToMax = (input) =>
    sharp(input).rotate().resize({
        width: IMAGE_MAX_SIDE,
        height: IMAGE_MAX_SIDE,
        fit: "inside",
        withoutEnlargement: true,
    });

/** A PNG that actually uses its alpha channel (logos, cut-outs). */
const hasTransparency = async (input) => {
    const { hasAlpha } = await sharp(input).metadata();
    if (!hasAlpha) return false;
    const { isOpaque } = await sharp(input).stats();
    return !isOpaque;
};

// Transparent PNGs stay PNG (a JPG would put them on a white box):
// only resized and recompressed losslessly.
const optimizeTransparentPng = async (file, input, before) => {
    const output = await resizeToMax(input)
        .withIccProfile("srgb")
        .png({ compressionLevel: 9, adaptiveFiltering: true })
        .toBuffer();

    if (output.length >= before) {
        return { before, after: before, action: "sin cambios (PNG transparente)" };
    }
    await replaceWith(file, file, (temp) => fs.writeFile(temp, output));
    return { before, after: output.length, action: "PNG transparente comprimido" };
};

const optimizeImage = async (file) => {
    const ext = path.extname(file).toLowerCase();
    const before = (await fs.stat(file)).size;
    let input = await fs.readFile(file);

    if (ext === ".png" && (await hasTransparency(input))) {
        if (DRY_RUN) return { before, after: before, action: "→ sigue PNG (tiene transparencia)" };
        return optimizeTransparentPng(file, input, before);
    }

    const target = ext === ".jpg" ? file : withExt(file, ".jpg");

    if (DRY_RUN) return { before, after: before, action: `→ ${path.basename(target)}` };

    if (ext === ".heic") {
        // sharp no trae decodificador HEIC: se pasa primero a JPEG sin pérdida visible.
        input = Buffer.from(
            await heicConvert({ buffer: input, format: "JPEG", quality: 1 }),
        );
    }

    const output = await resizeToMax(input)
        .flatten({ background: "#ffffff" })
        // Del perfil del iPhone (Display P3) a sRGB, que es lo que ve la web.
        .withIccProfile("srgb")
        .jpeg({ quality: IMAGE_QUALITY, mozjpeg: true })
        .toBuffer();

    // Un JPG que ya estaba bien comprimido se deja como está.
    if (
        ext !== ".heic" &&
        ext !== ".png" &&
        output.length > before * (1 - MIN_JPG_SAVING)
    ) {
        return { before, after: before, action: "sin cambios (ya estaba liviana)" };
    }

    await replaceWith(file, target, (temp) => fs.writeFile(temp, output));
    return { before, after: output.length, action: ext === ".jpg" ? "comprimida" : `${ext} → .jpg` };
};

// ─── Videos ───────────────────────────────────────────────────────────

const probe = async (file) => {
    const { stdout } = await run(ffprobeStatic.path, [
        "-v", "error",
        "-select_streams", "v:0",
        "-show_entries", "stream=color_transfer:format_tags=comment",
        "-of", "json",
        file,
    ]);
    const data = JSON.parse(stdout);
    return {
        isHdr: ["arib-std-b67", "smpte2084"].includes(
            data.streams?.[0]?.color_transfer,
        ),
        isOptimized: data.format?.tags?.comment === OPTIMIZED_TAG,
    };
};

const optimizeVideo = async (file) => {
    const before = (await fs.stat(file)).size;
    const target = withExt(file, ".mp4");
    const { isHdr, isOptimized } = await probe(file);

    if (isOptimized) return { before, after: before, action: "ya optimizado" };
    if (DRY_RUN) return { before, after: before, action: `→ ${path.basename(target)}${isHdr ? " (HDR → SDR)" : ""}` };

    const filters = [
        // HDR (HLG/PQ del iPhone) → SDR BT.709, si no los colores quedan grises.
        ...(isHdr
            ? [
                  "zscale=t=linear:npl=100",
                  "format=gbrpf32le",
                  "zscale=p=bt709",
                  "tonemap=hable:desat=0",
                  "zscale=t=bt709:m=bt709:r=tv",
              ]
            : []),
        `scale='if(gt(iw,ih),min(iw,${VIDEO_MAX_SIDE}),-2)':'if(gt(iw,ih),-2,min(ih,${VIDEO_MAX_SIDE}))'`,
        `fps='min(source_fps,${VIDEO_MAX_FPS})'`,
        "format=yuv420p",
    ];

    const temp = `${target}.tmp.mp4`;
    await run(
        ffmpegPath,
        [
            "-y", "-hide_banner", "-loglevel", "error",
            "-i", file,
            "-map", "0:v:0", "-map", "0:a:0?",
            "-vf", filters.join(","),
            "-c:v", "libx264", "-preset", "slow", "-crf", String(VIDEO_CRF),
            "-profile:v", "high",
            "-c:a", "aac", "-b:a", AUDIO_BITRATE,
            "-movflags", "+faststart",
            "-metadata", `comment=${OPTIMIZED_TAG}`,
            temp,
        ],
        { maxBuffer: 1024 * 1024 * 64 },
    );

    const after = (await fs.stat(temp)).size;
    if (after >= before) {
        await fs.unlink(temp);
        return { before, after: before, action: "sin cambios (el original ya era más liviano)" };
    }

    if (file !== target) await fs.unlink(file);
    await fs.rename(temp, target);
    return { before, after, action: isHdr ? "optimizado (HDR → SDR)" : "optimizado" };
};

// ─── Main ─────────────────────────────────────────────────────────────

const main = async () => {
    if (!ROOT) {
        console.error('Falta la carpeta. Uso: npm run media -- "C:\\ruta\\carpeta" [--dry-run]');
        process.exit(1);
    }

    const files = (await listFiles(path.resolve(ROOT))).filter(
        (file) => !file.includes(".tmp."),
    );
    const images = files.filter((f) => IMAGE_EXT.has(path.extname(f).toLowerCase()));
    const videos = files.filter((f) => VIDEO_EXT.has(path.extname(f).toLowerCase()));
    console.log(`${images.length} fotos y ${videos.length} videos${DRY_RUN ? " (dry run)" : ""}\n`);

    let totalBefore = 0;
    let totalAfter = 0;
    const failed = [];
    const queue = VIDEOS_ONLY ? videos : [...images, ...videos];

    for (const [i, file] of queue.entries()) {
        const relative = path.relative(ROOT, file);
        const isVideo = VIDEO_EXT.has(path.extname(file).toLowerCase());
        const started = Date.now();
        try {
            const { before, after, action } = isVideo
                ? await optimizeVideo(file)
                : await optimizeImage(file);
            totalBefore += before;
            totalAfter += after;
            const secs = ((Date.now() - started) / 1000).toFixed(0);
            console.log(
                `[${i + 1}/${queue.length}] ${relative}\n    ${formatMb(before)} → ${formatMb(after)}  ${action}${isVideo ? `  (${secs}s)` : ""}`,
            );
        } catch (error) {
            failed.push(relative);
            console.error(`[${i + 1}/${queue.length}] ${relative}\n    ERROR: ${error.message.split("\n")[0]}`);
        }
    }

    console.log(`\nTotal: ${formatMb(totalBefore)} → ${formatMb(totalAfter)}`);
    if (failed.length) {
        console.log(`\nNo se pudieron procesar (${failed.length}), quedaron como estaban:`);
        failed.forEach((f) => console.log(`  - ${f}`));
    }
};

main();
