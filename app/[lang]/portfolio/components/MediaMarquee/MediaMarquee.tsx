import { MediaTile } from "@/components";
import type { MediaItem } from "@/lib/types";
import type { CSSProperties } from "react";

type MediaMarqueeProps = {
    media: MediaItem[];
    alt: string;
    sizes: string;
    /** Stops the strip and its videos (e.g. card covered by the next one). */
    paused?: boolean;
};

// The widest frame it's used in (16:9 ≈ 1.8 heights wide), plus margin.
const FRAME_WIDTH_IN_HEIGHTS = 2.2;
// Travel speed: seconds to move one frame-height of distance.
const SECONDS_PER_HEIGHT = 6;

/**
 * An endless strip of the project's pieces, all at the frame's height
 * and each at its own aspect ratio — so vertical videos are shown whole
 * instead of being cropped into a 16:9 frame.
 */
export function MediaMarquee({
    media,
    alt,
    sizes,
    paused = false,
}: MediaMarqueeProps) {
    const setWidth = media.reduce(
        (sum, item) => sum + item.width / item.height,
        0,
    );
    // Each half of the strip must be wider than the frame, or a gap would
    // show before the loop restarts. Few/narrow pieces get repeated.
    const repeats = Math.max(1, Math.ceil(FRAME_WIDTH_IN_HEIGHTS / setWidth));
    const half = Array.from({ length: repeats }, () => media).flat();
    const strip = [...half, ...half];

    return (
        <div className="absolute inset-0 overflow-hidden">
            <div
                // pr equals gap, so both halves are exactly the same width
                // and moving by -50% lands on a seamless loop point.
                className="flex h-full w-max animate-marquee gap-2 pr-2 will-change-transform motion-reduce:[animation-play-state:paused]"
                style={
                    {
                        "--marquee-duration": `${setWidth * repeats * SECONDS_PER_HEIGHT}s`,
                        ...(paused && { animationPlayState: "paused" }),
                    } as CSSProperties
                }
            >
                {strip.map((item, index) => (
                    <div
                        key={`${item.src}-${index}`}
                        className="relative h-full shrink-0 overflow-hidden rounded-md"
                        style={{ aspectRatio: `${item.width} / ${item.height}` }}
                    >
                        <MediaTile
                            item={item}
                            // Only the first set is announced; repeats are decorative.
                            alt={index < media.length ? alt : ""}
                            sizes={sizes}
                            paused={paused}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}
