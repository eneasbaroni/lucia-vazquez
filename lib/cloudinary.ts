import type { MediaItem } from "./types";

// Stored URLs look like …/video/upload/q_auto/v123/LV/artist/name.mp4
const UPLOAD = /\/video\/upload\/(?:q_auto\/)?/;

/** Width to request for a video shown at tile/thumbnail size. */
export function tileWidth(item: MediaItem) {
    return item.width > item.height ? 1280 : 720;
}

/** Same video, scaled down on Cloudinary's side (never upscaled). */
export function videoUrl(src: string, width?: number) {
    if (!width || !UPLOAD.test(src)) return src;
    return src.replace(UPLOAD, `/video/upload/q_auto,w_${width},c_limit/`);
}

/** First frame as a JPG, shown until the video starts playing. */
export function posterUrl(src: string, width = 720) {
    if (!UPLOAD.test(src)) return undefined;
    return src
        .replace(UPLOAD, `/video/upload/so_0,q_auto,w_${width},c_limit/`)
        .replace(/\.mp4$/, ".jpg");
}
