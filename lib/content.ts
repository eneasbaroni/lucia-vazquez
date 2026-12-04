import portfolioData from "@/data/portfolio.json";
import servicesData from "@/data/services.json";
import type { Locale } from "./i18n/config";
import type {
    PortfolioData,
    PortfolioItem,
    Service,
    ServiceData,
} from "./types";

/** Services with their texts in `locale`. */
export function getServices(locale: Locale): Service[] {
    return (servicesData as ServiceData[]).map(({ text, ...service }) => ({
        ...service,
        ...text[locale],
    }));
}

/** Portfolio projects with their texts in `locale`. */
export function getPortfolio(locale: Locale): PortfolioItem[] {
    return (portfolioData as PortfolioData[]).map(({ text, ...project }) => ({
        ...project,
        ...text[locale],
    }));
}

/** Portfolio filters: one per service, labelled in `locale`. */
export function getCategories(locale: Locale) {
    return getServices(locale).map(({ slug, label }) => ({ slug, label }));
}
