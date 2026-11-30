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

export type Service = {
    slug: string;
    /** Service name: card title and Portfolio filter label. */
    label: string;
    accentIndices: number[];
    description: string;
    includes: string[];
    /** Rotated in the service card, in this order. */
    media: MediaItem[];
};

export type PortfolioItem = {
    slug: string;
    client: string;
    tagline: string;
    description: string;
    areas: string[];
    /** Portfolio filter slugs (services + "hospitality"). */
    categories: string[];
    /** Big stacked card ("Proyectos destacados") vs. compact grid. */
    featured: boolean;
    /** Background photo for the detail page hero. */
    heroImage?: string;
    /** Script-font letters for the detail page title. */
    accentIndices?: number[];
    /** Shown in the card. */
    media: MediaItem[];
    /** Everything for the detail page; only artists with one have it. */
    gallery?: MediaItem[];
};
