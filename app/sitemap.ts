import portfolio from "@/data/portfolio.json";
import { LOCALES, localizePath } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const paths = [
        "/",
        "/servicios",
        "/portfolio",
        "/sobre-mi",
        ...portfolio
            .filter((project) => "gallery" in project)
            .map((project) => `/portfolio/${project.slug}`),
    ];

    // Every page in every language, each pointing at its translations.
    return paths.flatMap((path) =>
        LOCALES.map((locale) => ({
            url: `${SITE_URL}${localizePath(path, locale)}`,
            lastModified: new Date(),
            alternates: {
                languages: Object.fromEntries(
                    LOCALES.map((item) => [
                        item,
                        `${SITE_URL}${localizePath(path, item)}`,
                    ]),
                ),
            },
        })),
    );
}
