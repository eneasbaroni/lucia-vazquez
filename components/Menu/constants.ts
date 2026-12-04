import type { Dictionary } from "@/lib/i18n";

type NavKey = keyof Pick<
    Dictionary["nav"],
    "home" | "portfolio" | "services" | "about"
>;

/** Site sections, in menu order. Labels come from the dictionary. */
export const NAV_ITEMS: { key: NavKey; href: string }[] = [
    { key: "home", href: "/" },
    { key: "portfolio", href: "/portfolio" },
    { key: "services", href: "/servicios" },
    { key: "about", href: "/sobre-mi" },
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
