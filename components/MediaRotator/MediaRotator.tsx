"use client";

import type { MediaItem } from "@/lib/types";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { MediaTile } from "../MediaTile/MediaTile";

type MediaRotatorProps = {
    media: MediaItem[];
    alt: string;
    sizes: string;
    /** Show each piece's `label` (artist) in a pill. */
    showLabels?: boolean;
    /** Full-size videos for big frames; tiles use scaled-down ones. */
    downscale?: boolean;
    /** Stops rotating and pauses videos (e.g. card covered by the next one). */
    paused?: boolean;
    /** Show each piece whole (no crop), over a blurred copy of itself. */
    contain?: boolean;
};

const SLIDE_S = 4.5;
const FADE_S = 0.8;

/** Crossfades through `media`, with story-style progress bars on top. */
export function MediaRotator({
    media,
    alt,
    sizes,
    showLabels = false,
    downscale = true,
    paused = false,
    contain = false,
}: MediaRotatorProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { amount: 0.3 });
    const [activeIndex, setActiveIndex] = useState(0);

    const current = media[activeIndex];
    const canRotate = media.length > 1;
    // Only run while on screen — stacked cards stay mounted, and
    // off-screen ones shouldn't keep swapping (and loading) media.
    const isRunning = canRotate && isInView && !paused;

    function goToNext() {
        setActiveIndex((prev) => (prev + 1) % media.length);
    }

    return (
        <div ref={containerRef} className="absolute inset-0">
            <AnimatePresence initial={false}>
                <motion.div
                    key={current.src}
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: FADE_S, ease: "easeInOut" }}
                >
                    <MediaTile
                        item={current}
                        alt={current.label ? `${alt} — ${current.label}` : alt}
                        sizes={sizes}
                        downscale={downscale}
                        paused={paused}
                        contain={contain}
                    />
                </motion.div>
            </AnimatePresence>

            {canRotate && (
                <div className="pointer-events-none absolute inset-x-4 top-4 flex gap-1.5 mobile:inset-x-2 mobile:top-2 mobile:gap-1">
                    {media.map((item, index) => (
                        <div
                            key={item.src}
                            className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/30"
                        >
                            <motion.div
                                // Re-keyed per slide (and per pause/resume) so the
                                // active segment always refills from empty.
                                key={
                                    index === activeIndex
                                        ? `active-${activeIndex}-${isRunning}`
                                        : `idle-${index}`
                                }
                                className="h-full w-full origin-left bg-white"
                                initial={{
                                    scaleX: index < activeIndex ? 1 : 0,
                                }}
                                animate={{
                                    scaleX:
                                        index < activeIndex ||
                                        (index === activeIndex && isRunning)
                                            ? 1
                                            : 0,
                                }}
                                transition={
                                    index === activeIndex
                                        ? { duration: SLIDE_S, ease: "linear" }
                                        : { duration: 0 }
                                }
                                onAnimationComplete={() => {
                                    // The filled bar is what advances the slide,
                                    // so bar and image can never drift apart.
                                    if (index === activeIndex && isRunning) {
                                        goToNext();
                                    }
                                }}
                            />
                        </div>
                    ))}
                </div>
            )}

            {showLabels && current.label && (
                <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                        key={current.label + activeIndex}
                        className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-black/50 px-3 py-1 font-archivo text-xs font-bold uppercase tracking-widest text-white backdrop-blur-sm font-stretch-80% mobile:bottom-2 mobile:left-2 mobile:text-[0.6rem]"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                        {current.label}
                    </motion.span>
                </AnimatePresence>
            )}
        </div>
    );
}
