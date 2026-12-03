import services from "@/data/services.json";

// The Portfolio filters are the services, read straight from
// data/services.json so they can never drift apart.
export const CATEGORIES = services.map(({ slug, label }) => ({ slug, label }));
