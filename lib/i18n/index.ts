import type { Locale } from "./config";
import { en } from "./dictionaries/en";
import { es, type Dictionary } from "./dictionaries/es";

export * from "./config";
export type { Accented, Dictionary } from "./dictionaries/es";

const DICTIONARIES: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
    return DICTIONARIES[locale];
}
