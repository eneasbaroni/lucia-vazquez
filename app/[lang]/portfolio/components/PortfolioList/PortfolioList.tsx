"use client";

import { useIsMobile } from "@/lib/useIsMobile";
import type { PortfolioItem } from "@/lib/types";
import { useScroll } from "motion/react";
import { useRef } from "react";
import { OtherProjects } from "../OtherProjects/OtherProjects";
import { PortfolioCard } from "../PortfolioCard/PortfolioCard";
import { PortfolioCardMobile } from "../PortfolioCardMobile/PortfolioCardMobile";
import { PortfolioFilters } from "../PortfolioFilters/PortfolioFilters";

type PortfolioListProps = {
    projects: PortfolioItem[];
    categories: { slug: string; label: string }[];
};

export function PortfolioList({ projects, categories }: PortfolioListProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const stackRef = useRef<HTMLDivElement>(null);
    const isMobile = useIsMobile();

    const featured = projects.filter((project) => project.featured);
    const others = projects.filter((project) => !project.featured);

    // Whole list: drives the filters' fade in / out.
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });
    // Stacked cards only: their shrink math assumes the container holds
    // nothing but them.
    const { scrollYProgress: stackProgress } = useScroll({
        target: stackRef,
        offset: ["start start", "end end"],
    });

    return (
        <div ref={containerRef} id="portfolio-work">
            <PortfolioFilters
                scrollYProgress={scrollYProgress}
                categories={categories}
            />

            <div ref={stackRef}>
                {isMobile
                    ? featured.map((project) => (
                          <PortfolioCardMobile
                              key={project.slug}
                              project={project}
                          />
                      ))
                    : featured.map((project, index) => (
                          <PortfolioCard
                              key={project.slug}
                              project={project}
                              index={index}
                              total={featured.length}
                              scrollYProgress={stackProgress}
                          />
                      ))}
            </div>

            {others.length > 0 && <OtherProjects projects={others} />}
        </div>
    );
}
