export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];

/** Spanish keeps the unprefixed URLs (/portfolio); English lives under /en. */
export const DEFAULT_LOCALE: Locale = "es";

/** Remembers the visitor's choice; read by proxy.ts on every request. */
export const LOCALE_COOKIE = "NEXT_LOCALE";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function isLocale(value: string | undefined): value is Locale {
    return (LOCALES as readonly string[]).includes(value ?? "");
}

const LOCALE_PREFIX = new RegExp(`^/(${LOCALES.join("|")})(?=/|$)`);

/** "/en/portfolio" (or the internal "/es/portfolio") → "/portfolio". */
export function stripLocale(pathname: string) {
    return pathname.replace(LOCALE_PREFIX, "") || "/";
}

/** "/portfolio" → "/portfolio" in Spanish, "/en/portfolio" in English. */
export function localizePath(path: string, locale: Locale) {
    if (locale === DEFAULT_LOCALE) return path;
    return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** hreflang alternates for a page, for its metadata. */
export function alternatesFor(path: string, locale: Locale) {
    return {
        canonical: localizePath(path, locale),
        languages: {
            ...Object.fromEntries(
                LOCALES.map((item) => [item, localizePath(path, item)]),
            ),
            "x-default": localizePath(path, DEFAULT_LOCALE),
        },
    };
}
