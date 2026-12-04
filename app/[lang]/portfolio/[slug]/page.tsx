import { AccentedText, MediaTile, PageHero } from "@/components";
import { getPortfolio } from "@/lib/content";
import {
    alternatesFor,
    getDictionary,
    isLocale,
    localizePath,
    type Locale,
} from "@/lib/i18n";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

/** Only artists with extra material ("Ver más") have a page. */
function findProject(locale: Locale, slug: string) {
    return getPortfolio(locale).find(
        (project) => project.slug === slug && project.gallery,
    );
}

export const dynamicParams = false;

export function generateStaticParams() {
    // Same artists in every language; [lang] comes from the root layout.
    return getPortfolio("es")
        .filter((project) => project.gallery)
        .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
    params,
}: PageProps<"/[lang]/portfolio/[slug]">): Promise<Metadata> {
    const { lang, slug } = await params;
    if (!isLocale(lang)) return {};
    const project = findProject(lang, slug);
    if (!project) return {};
    return {
        title: project.client,
        description: project.description,
        alternates: alternatesFor(`/portfolio/${slug}`, lang),
    };
}

export default async function ProjectPage({
    params,
}: PageProps<"/[lang]/portfolio/[slug]">) {
    const { lang, slug } = await params;
    if (!isLocale(lang)) notFound();
    const project = findProject(lang, slug);
    if (!project?.gallery) notFound();
    const t = getDictionary(lang).portfolio;

    return (
        <main className="flex flex-1 flex-col bg-black text-white">
            <PageHero
                image={project.heroImage}
                anchorTop
                title={
                    <AccentedText
                        text={project.client}
                        accentIndices={project.accentIndices ?? []}
                    />
                }
                description={project.tagline}
            />

            <section className="flex flex-col gap-16 px-10 py-24 mobile:gap-10 mobile:px-5 mobile:py-16">
                <div className="grid grid-cols-2 gap-12 mobile:grid-cols-1 mobile:gap-8">
                    <p className="text-lg font-light text-white/80 mobile:text-base">
                        {project.description}
                    </p>

                    <div className="flex flex-col gap-6 mobile:gap-4">
                        <h2 className="font-instrument-serif text-sm font-normal tracking-widest uppercase opacity-60 mobile:text-xs">
                            {t.areasTitle}
                        </h2>
                        <ul className="grid grid-cols-2 gap-x-8 gap-y-3 mobile:gap-y-2">
                            {project.areas.map((area) => (
                                <li
                                    key={area}
                                    className="flex items-start gap-3 text-sm font-light text-white/80 mobile:text-xs"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="mt-0.5 block h-4 w-2.5 shrink-0 bg-white mask-[url(/images/isotipo.svg)] mask-contain mask-center mask-no-repeat"
                                    />
                                    {area}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Masonry: every piece at its own aspect ratio. */}
                <div className="columns-3 gap-4 mobile:columns-2 mobile:gap-2">
                    {project.gallery.map((item) => (
                        <div
                            key={item.src}
                            className="relative mb-4 w-full break-inside-avoid overflow-hidden rounded-lg mobile:mb-2 mobile:rounded-md"
                            style={{
                                aspectRatio: `${item.width} / ${item.height}`,
                            }}
                        >
                            <MediaTile
                                item={item}
                                alt={project.client}
                                sizes="(max-width: 767px) 50vw, 33vw"
                            />
                        </div>
                    ))}
                </div>

                <Link
                    href={localizePath("/portfolio", lang)}
                    className="font-archivo self-center rounded-full border border-white/40 px-10 py-4 text-base font-black tracking-normal uppercase font-stretch-80% text-white transition-colors duration-300 hover:bg-white hover:text-black mobile:w-full mobile:text-center mobile:text-sm"
                >
                    ←{" "}
                    <AccentedText
                        text={t.back.text}
                        accentIndices={t.back.accent}
                    />
                </Link>
            </section>
        </main>
    );
}
