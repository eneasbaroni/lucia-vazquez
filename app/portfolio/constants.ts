import services from "@/data/services.json";

// The Portfolio filters are the services, read straight from
// data/services.json so they can never drift apart. Hospitality is no
// longer a service but still has work to show, so it keeps its filter.
export const CATEGORIES = [
    ...services.map(({ slug, label }) => ({ slug, label })),
    { slug: "hospitality", label: "Hospitality" },
];
