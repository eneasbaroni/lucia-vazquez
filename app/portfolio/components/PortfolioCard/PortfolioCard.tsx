"use client";

import type { PortfolioItem } from "@/lib/types";
import { useStackCardVisible } from "@/lib/useStackCardVisible";
import { motion, useTransform, type MotionValue } from "motion/react";
import { MediaMarquee } from "../MediaMarquee/MediaMarquee";
import { ProjectInfo } from "../ProjectInfo/ProjectInfo";

type PortfolioCardProps = {
    project: PortfolioItem;
    index: number;
    total: number;
    scrollYProgress: MotionValue<number>;
};

const MIN_SCALE = 0.88;
const MIN_CARD_SCALE = 0.97;
const SECTION_VH = 100;
const HOLD_VH = 35;
const CARD_UNIT_VH = SECTION_VH + HOLD_VH;

/** Featured project: a big stacked (sticky) card. Desktop only. */
export function PortfolioCard({
    project,
    index,
    total,
    scrollYProgress,
}: PortfolioCardProps) {
    // scrollYProgress reaches 1 when the container's end meets the
    // viewport's end (offset "end end"), i.e. after scrolling only
    // (total * CARD_UNIT_VH - SECTION_VH) worth of height — one
    // viewport short of the container's full height. So progress is
    // NOT proportional to index/total; it has to be derived from the
    // actual scrollable distance.
    //
    // All sections share the same scroll container, so a card doesn't
    // "unstick" on its own — it stays pinned (already shrunk, already
    // faded) until the next card's section reaches the top and covers
    // it with a higher z-index. That happens a full CARD_UNIT_VH later,
    // not just SECTION_VH later.
    const scrollableVh = total * CARD_UNIT_VH - SECTION_VH;
    const start = (index * CARD_UNIT_VH) / scrollableVh;
    // The last card has no next section to cover it, so its raw
    // cover point falls past 1 — clamp it, since scrollYProgress
    // (and the offsets Framer Motion feeds to the WAAPI) never go
    // beyond [0, 1].
    const coverPoint = Math.min(
        1,
        ((index + 1) * CARD_UNIT_VH) / scrollableVh,
    );

    const imageScale = useTransform(
        scrollYProgress,
        [start, coverPoint],
        [1, MIN_SCALE],
    );
    const cardScale = useTransform(
        scrollYProgress,
        [start, coverPoint],
        [1, MIN_CARD_SCALE],
    );
    const isVisible = useStackCardVisible(scrollYProgress, {
        index,
        total,
        sectionVh: SECTION_VH,
        cardUnitVh: CARD_UNIT_VH,
    });

    return (
        <>
            <section
                style={{ zIndex: index + 1 }}
                className="sticky top-0 h-dvh w-full bg-linear-to-b from-transparent from-50% to-lv-cream to-50% text-black"
            >
                {/* Anchored to the top, not centered: descriptions differ in
                    length, and a centered block would put each white frame
                    at a different height — the taller card underneath would
                    peek out above the next one through the transparent top
                    half. Fixed top = every frame exactly covers the last;
                    the text grows down over the opaque cream half. */}
                <div className="flex h-full w-full flex-col items-start justify-start gap-6 px-10 pt-[12dvh] pb-12 pl-[29%]">
                    <motion.div
                        className="flex w-full origin-center items-center justify-center overflow-hidden rounded-xl bg-white p-8 will-change-transform"
                        style={{ scale: cardScale }}
                    >
                        {/* 16:9, but never taller than half the screen, so
                            the text below always fits on short laptops.
                            The strip adapts to whatever height results. */}
                        <motion.div
                            className="relative aspect-video max-h-[50dvh] w-full origin-center will-change-transform"
                            style={{ scale: imageScale }}
                        >
                            <MediaMarquee
                                media={project.media}
                                alt={project.client}
                                sizes="25vw"
                                paused={!isVisible}
                            />
                        </motion.div>
                    </motion.div>

                    <ProjectInfo project={project} />
                </div>
            </section>

            <div style={{ height: `${HOLD_VH}dvh` }} aria-hidden="true" />
        </>
    );
}
