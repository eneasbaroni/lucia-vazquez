"use client";

import { RollingLink } from "@/components";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { PortfolioItem } from "@/lib/types";

type ProjectInfoProps = {
    project: PortfolioItem;
    /** Narrow cards: tagline under the name instead of beside it. */
    compact?: boolean;
};

export function ProjectInfo({ project, compact = false }: ProjectInfoProps) {
    const { dict, href } = useI18n();
    return (
        <div className="flex w-full flex-col gap-3 text-black mobile:gap-2">
            <div
                className={`flex w-full border-b border-black/30 ${
                    compact
                        ? "flex-col gap-1 pb-2"
                        : "items-center gap-4 mobile:flex-col mobile:items-start mobile:gap-1 mobile:pb-2"
                }`}
            >
                <span
                    className={`font-archivo font-black tracking-normal uppercase font-stretch-80% ${
                        compact ? "text-base" : "pb-1 text-sm mobile:pb-0 mobile:text-base"
                    }`}
                >
                    {project.client}
                </span>

                <span
                    className={`font-instrument-serif text-black/70 ${
                        compact ? "text-sm" : "pb-1 text-base mobile:pb-0 mobile:text-sm"
                    }`}
                >
                    {project.tagline}
                </span>
            </div>

            <div className="flex items-end justify-between gap-10 mobile:flex-col mobile:items-start mobile:gap-3">
                <p
                    className={`max-w-3xl font-light text-black/70 ${
                        compact ? "text-xs leading-relaxed" : "text-sm mobile:text-xs mobile:leading-relaxed"
                    }`}
                >
                    {project.description}
                </p>

                {project.gallery && (
                    <RollingLink
                        href={href(`/portfolio/${project.slug}`)}
                        className="shrink-0 text-base text-black"
                    >
                        {dict.actions.viewMore}
                    </RollingLink>
                )}
            </div>
        </div>
    );
}
