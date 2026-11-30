import { AccentedText, MediaTile, PageHero } from "@/components";
import portfolioData from "@/data/portfolio.json";
import type { PortfolioItem } from "@/lib/types";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const portfolio = portfolioData as PortfolioItem[];
// Only artists with extra material ("Ver más") have a page.
const withGallery = portfolio.filter((project) => project.gallery);

export const dynamicParams = false;

export function generateStaticParams() {
    return withGallery.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
    params,
}: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
    const { slug } = await params;
    const project = withGallery.find((item) => item.slug === slug);
    if (!project) return {};
    return { title: project.client, description: project.description };
}

export default async function ProjectPage({
    params,
}: PageProps<"/portfolio/[slug]">) {
    const { slug } = await params;
    const project = withGallery.find((item) => item.slug === slug);
    if (!project?.gallery) notFound();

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
                            Áreas de trabajo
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
                    href="/portfolio"
                    className="font-archivo self-center rounded-full border border-white/40 px-10 py-4 text-base font-black tracking-normal uppercase font-stretch-80% text-white transition-colors duration-300 hover:bg-white hover:text-black mobile:w-full mobile:text-center mobile:text-sm"
                >
                    ←{" "}
                    <AccentedText
                        text="Volver al portfolio"
                        accentIndices={[4, 15]}
                    />
                </Link>
            </section>
        </main>
    );
}
