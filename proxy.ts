import { NextResponse, type NextRequest } from "next/server";
import {
    DEFAULT_LOCALE,
    isLocale,
    LOCALE_COOKIE,
    type Locale,
} from "@/lib/i18n/config";

/**
 * Every page lives under app/[lang], but Spanish keeps its unprefixed
 * URLs: /portfolio is served from /es/portfolio, while English is /en/….
 *
 * - /en/…  → served as is.
 * - /es/…  → redirected to the unprefixed URL (one canonical address).
 * - /…     → Spanish, unless the visitor chose English (cookie) or, on a
 *            first visit, their browser prefers English: then /en/….
 */
export function proxy(request: NextRequest) {
    const { pathname, search } = request.nextUrl;
    const firstSegment = pathname.split("/")[1];

    if (firstSegment === DEFAULT_LOCALE) {
        const url = request.nextUrl.clone();
        url.pathname = pathname.slice(DEFAULT_LOCALE.length + 1) || "/";
        return NextResponse.redirect(url);
    }

    if (isLocale(firstSegment)) return NextResponse.next();

    const locale = preferredLocale(request);
    if (locale !== DEFAULT_LOCALE) {
        const url = request.nextUrl.clone();
        url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
        return NextResponse.redirect(url);
    }

    return NextResponse.rewrite(
        new URL(`/${DEFAULT_LOCALE}${pathname}${search}`, request.url),
    );
}

/** The visitor's saved choice, else their browser's first supported language. */
function preferredLocale(request: NextRequest): Locale {
    const saved = request.cookies.get(LOCALE_COOKIE)?.value;
    if (isLocale(saved)) return saved;

    // "en-US,en;q=0.9,es;q=0.8" → ["en", "en", "es"], by preference.
    const languages = (request.headers.get("accept-language") ?? "")
        .split(",")
        .map((part) => {
            const [tag, quality] = part.trim().split(";q=");
            return {
                language: tag.toLowerCase().split("-")[0],
                quality: quality ? Number(quality) : 1,
            };
        })
        .sort((a, b) => b.quality - a.quality);

    return (
        languages.map(({ language }) => language).find(isLocale) ??
        DEFAULT_LOCALE
    );
}

export const config = {
    // Pages only: not Next internals, files with an extension (images,
    // the CV, icon.svg, sitemap.xml…) or the generated metadata images.
    matcher: [
        "/((?!_next|api|opengraph-image|twitter-image|apple-icon|icon|.*\\..*).*)",
    ],
};
