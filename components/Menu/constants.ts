import { CV } from "@/lib/site";

export const LINKS: {
    label: string;
    href: string;
    accentIndices: number[];
    /** File name to save as: makes it a download link. */
    download?: string;
}[] = [
    { label: "Inicio", href: "/", accentIndices: [2, 5] },
    { label: "Portfolio", href: "/portfolio", accentIndices: [1, 4] },
    { label: "Servicios", href: "/servicios", accentIndices: [1, 7] },
    { label: "Sobre mí", href: "/sobre-mi", accentIndices: [1, 7] },
    {
        label: "Descargar CV",
        href: CV.href,
        accentIndices: [1, 6],
        download: CV.fileName,
    },
];

export const STRIPES: {
    color: string;
    duration: number;
    exitDuration: number;
    peakHeight: string;
}[] = [
    {
        color: "bg-lv-blue",
        duration: 2.2,
        exitDuration: 1.1,
        peakHeight: "3.4dvh",
    },
    {
        color: "bg-lv-yellow",
        duration: 1.6,
        exitDuration: 0.85,
        peakHeight: "1.7dvh",
    },
    {
        color: "bg-lv-blue",
        duration: 1.1,
        exitDuration: 0.6,
        peakHeight: "3.4dvh",
    },
];

export const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const;

export const CURTAIN_DURATION = 1.3;

export const STRIPES_DELAY = 0.15;
