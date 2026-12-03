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
    /**
     * Show the whole piece instead of cropping it to the frame. The gaps
     * are filled with a blurred, darkened copy of the same piece.
     */
    contain?: boolean;
    /**
     * Start buffering the video before it is shown ("auto"), e.g. the
     * next slide of a rotator. Default: nothing loads until on screen.
     */
    preload?: "none" | "auto";
    /** Called when the video actually starts playing. */
    onPlaying?: () => void;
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
    contain = false,
    preload = "none",
    onPlaying,
}: MediaTileProps) {
    const fit = contain ? "object-contain" : "object-cover";

    const media =
        item.type === "video" ? (
            <LazyVideo
                src={videoUrl(item.src, downscale ? tileWidth(item) : undefined)}
                poster={posterUrl(item.src)}
                paused={paused}
                fit={fit}
                preload={preload}
                onPlaying={onPlaying}
            />
        ) : (
            <Image
                src={item.src}
                alt={alt}
                fill
                sizes={sizes}
                className={
                    item.transparent
                        ? "bg-white object-contain p-[6%]"
                        : fit
                }
            />
        );

    if (!contain || item.transparent) return media;

    return (
        <>
            <Backdrop item={item} />
            {media}
        </>
    );
}

/**
 * Blurred, darkened copy behind a contained piece. A still image even
 * for videos (their first frame, tiny): blurring a second playing video
 * would double the decoding work for something nobody looks at.
 */
function Backdrop({ item }: { item: MediaItem }) {
    const src = item.type === "video" ? posterUrl(item.src, 160) : item.src;
    if (!src) return <div className="absolute inset-0 bg-black" />;

    return (
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-black">
            {item.type === "video" ? (
                // Remote Cloudinary still; next/image would need remotePatterns
                // config for a 160px blurred background.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={src}
                    alt=""
                    className="h-full w-full scale-125 object-cover opacity-60 blur-2xl"
                />
            ) : (
                <Image
                    src={src}
                    alt=""
                    fill
                    sizes="10vw"
                    className="scale-125 object-cover opacity-60 blur-2xl"
                />
            )}
        </div>
    );
}

type LazyVideoProps = {
    src: string;
    poster?: string;
    paused: boolean;
    fit: "object-cover" | "object-contain";
    preload: "none" | "auto";
    onPlaying?: () => void;
};

function LazyVideo({
    src,
    poster,
    paused,
    fit,
    preload,
    onPlaying,
}: LazyVideoProps) {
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
            preload={preload}
            onPlaying={onPlaying}
            className={`absolute inset-0 h-full w-full ${fit}`}
        />
    );
}
