import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { getDictionary, isLocale } from ".";

/**
 * Current locale and its texts, for Server Components anywhere in the
 * tree — read from the [lang] root segment, no prop drilling.
 */
export async function getI18n() {
    const locale = await lang();
    if (!isLocale(locale)) notFound();
    return { locale, dict: getDictionary(locale) };
}
