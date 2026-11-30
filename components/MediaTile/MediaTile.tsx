"use client";

import { posterUrl, tileWidth, videoUrl } from "@/lib/cloudinary";
import type { MediaItem } from "@/lib/types";
import { useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";

type MediaTileProps = {
    item: MediaItem;
    alt: string;
    sizes: string;
    /** Request a scaled-down video (tiles); false keeps the full size. */
    downscale?: boolean;
    /** Keep the video stopped even if on screen (e.g. covered by a card). */
    paused?: boolean;
};

/**
 * Fills its (relative) parent with a photo or a muted looping video.
 * Videos only download and play while on screen, so pages with many
 * of them (marquees, galleries) stay light.
 */
export function MediaTile({
    item,
    alt,
    sizes,
    downscale = true,
    paused = false,
}: MediaTileProps) {
    if (item.type === "video") {
        return (
            <LazyVideo
                src={videoUrl(item.src, downscale ? tileWidth(item) : undefined)}
                poster={posterUrl(item.src)}
                paused={paused}
            />
        );
    }

    return (
        <Image
            src={item.src}
            alt={alt}
            fill
            sizes={sizes}
            className={
                item.transparent
                    ? "bg-white object-contain p-[6%]"
                    : "object-cover"
            }
        />
    );
}

type LazyVideoProps = { src: string; poster?: string; paused: boolean };

function LazyVideo({ src, poster, paused }: LazyVideoProps) {
    const ref = useRef<HTMLVideoElement>(null);
    const isInView = useInView(ref, { amount: 0.1 });
    const shouldPlay = isInView && !paused;

    useEffect(() => {
        const video = ref.current;
        if (!video) return;
        if (shouldPlay) {
            // Autoplay can be refused (e.g. low-power mode): the poster stays.
            video.play().catch(() => {});
        } else {
            video.pause();
        }
    }, [shouldPlay]);

    return (
        <video
            ref={ref}
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            preload="none"
            className="absolute inset-0 h-full w-full object-cover"
        />
    );
}
