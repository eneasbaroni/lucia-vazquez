"use client";

import { AccentedText, MediaRotator } from "@/components";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { PortfolioItem } from "@/lib/types";
import { motion } from "motion/react";
import { ProjectInfo } from "../ProjectInfo/ProjectInfo";

type OtherProjectsProps = {
    projects: PortfolioItem[];
};

/** Non-featured projects: a compact grid of vertical cards. */
export function OtherProjects({ projects }: OtherProjectsProps) {
    const title = useI18n().dict.portfolio.otherProjects;
    return (
        // Same left offset as the stacked cards: the fixed filters live there.
        <section className="flex flex-col gap-10 bg-lv-cream px-10 pt-24 pb-32 pl-[29%] text-black mobile:gap-6 mobile:px-5 mobile:pt-6 mobile:pb-16">
            <h2 className="font-archivo border-b border-black/30 pb-3 text-[clamp(2rem,4vw,3.5rem)] leading-[0.9] tracking-tight uppercase mobile:text-[1.75rem]">
                <AccentedText text={title.text} accentIndices={title.accent} />
            </h2>

            <div className="grid grid-cols-3 gap-x-6 gap-y-12 mobile:grid-cols-1 mobile:gap-y-10">
                {projects.map((project, index) => (
                    <motion.article
                        key={project.slug}
                        className="flex flex-col gap-4 mobile:gap-3"
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.6,
                            ease: "easeOut",
                            delay: (index % 3) * 0.08,
                        }}
                    >
                        <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl bg-black/5">
                            <MediaRotator
                                media={project.media}
                                alt={project.client}
                                sizes="(max-width: 767px) 100vw, 25vw"
                            />
                        </div>

                        <ProjectInfo project={project} compact />
                    </motion.article>
                ))}
            </div>
        </section>
    );
}
