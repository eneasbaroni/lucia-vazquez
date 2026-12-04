"use client";

import { AccentedText, MediaRotator, RollingLink } from "@/components";
import type { Service } from "@/lib/types";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { useIsMobile } from "@/lib/useIsMobile";
import { useStackCardVisible } from "@/lib/useStackCardVisible";
import { motion, useTransform, type MotionValue } from "motion/react";

type ServiceCardProps = {
    service: Service;
    index: number;
    total: number;
    scrollYProgress: MotionValue<number>;
};

const MIN_SCALE = 0.88;
const SECTION_VH = 100;
const HOLD_VH = 35;
const CARD_UNIT_VH = SECTION_VH + HOLD_VH;

export function ServiceCard({
    service,
    index,
    total,
    scrollYProgress,
}: ServiceCardProps) {
    const isDark = index % 2 === 0;
    const { dict, href } = useI18n();

    // Same math as PortfolioCard: scrollYProgress ("start start" →
    // "end end") hits 1 one viewport before the container's end, so it
    // is NOT proportional to index / total. Each card reaches the top
    // of the screen after index * CARD_UNIT_VH of scroll, so that's
    // where its shrink must start — otherwise every card after the
    // first starts shrinking early, and later cards more so.
    const scrollableVh = total * CARD_UNIT_VH - SECTION_VH;
    const start = (index * CARD_UNIT_VH) / scrollableVh;
    // Ends when the next card covers it; the last card has none, so
    // clamp to the end of the scroll range.
    const end = Math.min(1, ((index + 1) * CARD_UNIT_VH) / scrollableVh);
    const windowScale = useTransform(
        scrollYProgress,
        [start, end],
        [1, MIN_SCALE],
    );
    const imageScale = useTransform(windowScale, (value) => 1 / value);
    // The phone frame is small: the 720px video is plenty and loads
    // much faster on mobile data.
    const isMobile = useIsMobile();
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
                className={`sticky top-0 flex h-dvh w-full items-stretch gap-8 px-10 py-14 mobile:flex-col mobile:gap-3 mobile:px-5 mobile:pt-14 mobile:pb-8 ${
                    isDark ? "bg-black text-white" : "bg-white text-black"
                }`}
            >
                <span className="font-instrument-serif [writing-mode:vertical-rl] self-start rotate-180 pb-6 text-sm mobile:text-xs tracking-widest uppercase opacity-60 mobile:order-2 mobile:rotate-0 mobile:pb-0 mobile:[writing-mode:horizontal-tb]">
                    {dict.services.cardLabel} / {String(index + 1).padStart(2, "0")}
                </span>

                <div className="flex flex-1 flex-col justify-between py-4 mobile:order-3 mobile:justify-start mobile:gap-4 mobile:py-0">
                    <div className="flex flex-col gap-6 mobile:gap-2">
                        <h2 className="font-archivo ![font-stretch:80%] max-w-2xl text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.9] tracking-tight uppercase mobile:text-[1.75rem]">
                            <AccentedText
                                text={service.label}
                                accentIndices={service.accentIndices}
                            />
                        </h2>

                        <p
                            className={`max-w-md text-base font-light mobile:text-sm ${
                                isDark ? "text-white/70" : "text-black/60"
                            }`}
                        >
                            {service.description}
                        </p>
                    </div>

                    <div className="flex flex-col gap-5 mobile:mt-auto mobile:gap-3">
                        <h3 className="font-instrument-serif text-sm tracking-widest uppercase opacity-60 mobile:hidden">
                            {dict.services.includes}
                        </h3>

                        <ul className="grid max-w-2xl grid-cols-2 gap-x-10 gap-y-3 mobile:flex mobile:flex-wrap mobile:gap-x-3 mobile:gap-y-1.5">
                            {service.includes.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-center gap-3 text-sm font-light mobile:gap-1.5 mobile:text-xs"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="block h-4 w-2.5 shrink-0 bg-current mask-[url(/images/isotipo.svg)] mask-contain mask-center mask-no-repeat mobile:h-3 mobile:w-2"
                                    />
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <div
                            className={`border-t ${
                                isDark ? "border-white/20" : "border-black/20"
                            }`}
                        />

                        <RollingLink
                            href={href(`/portfolio?categoria=${service.slug}`)}
                            className="text-base"
                        >
                            {dict.actions.viewPortfolio}
                        </RollingLink>
                    </div>
                </div>

                <div className="relative h-full w-[42%] shrink-0 mobile:order-1 mobile:h-[34dvh] mobile:w-full">
                    <motion.div
                        className="absolute inset-0 overflow-hidden rounded-2xl"
                        style={{ scale: windowScale }}
                    >
                        <motion.div
                            className="absolute inset-0"
                            style={{ scale: imageScale }}
                        >
                            <MediaRotator
                                media={service.media}
                                alt={service.label}
                                sizes="(max-width: 767px) 100vw, 42vw"
                                downscale={isMobile}
                                showLabels
                                paused={!isVisible}
                                contain
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            <div style={{ height: `${HOLD_VH}dvh` }} aria-hidden="true" />
        </>
    );
}
