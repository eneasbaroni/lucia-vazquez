import type { Locale } from "./i18n/config";

export type MediaItem = {
    type: "image" | "video";
    src: string;
    width: number;
    height: number;
    /** PNG with a transparent background (illustrations): shown whole, on white. */
    transparent?: boolean;
    /** Project / artist the piece belongs to. */
    label?: string;
};

/** The translatable part of a service. */
type ServiceText = {
    /** Service name: card title and Portfolio filter label. */
    label: string;
    accentIndices: number[];
    description: string;
    includes: string[];
};

/** A service as stored in data/services.json, with every language. */
export type ServiceData = {
    slug: string;
    text: Record<Locale, ServiceText>;
    /** Rotated in the service card, in this order. */
    media: MediaItem[];
};

/** A service resolved to one language, as components use it. */
export type Service = Omit<ServiceData, "text"> & ServiceText;

/** The translatable part of a portfolio project. */
type PortfolioText = {
    tagline: string;
    description: string;
    areas: string[];
};

/** A project as stored in data/portfolio.json, with every language. */
export type PortfolioData = {
    slug: string;
    /** Artist name: the same in every language. */
    client: string;
    /** Portfolio filter slugs (service slugs). */
    categories: string[];
    /** Big stacked card ("Proyectos destacados") vs. compact grid. */
    featured: boolean;
    /** Background photo for the detail page hero. */
    heroImage?: string;
    /** Script-font letters for the detail page title. */
    accentIndices?: number[];
    text: Record<Locale, PortfolioText>;
    /** Shown in the card. */
    media: MediaItem[];
    /** Everything for the detail page; only artists with one have it. */
    gallery?: MediaItem[];
};

/** A project resolved to one language, as components use it. */
export type PortfolioItem = Omit<PortfolioData, "text"> & PortfolioText;
