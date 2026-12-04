"use client";

import { createContext, useContext, type ReactNode } from "react";
import { localizePath, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/es";

type I18nContextValue = { locale: Locale; dict: Dictionary };

const I18nContext = createContext<I18nContextValue | null>(null);

/** Hands the current locale and its texts to Client Components. */
export function I18nProvider({
    locale,
    dict,
    children,
}: I18nContextValue & { children: ReactNode }) {
    return (
        <I18nContext.Provider value={{ locale, dict }}>
            {children}
        </I18nContext.Provider>
    );
}

export function useI18n() {
    const context = useContext(I18nContext);
    if (!context) throw new Error("useI18n must be used inside I18nProvider");
    const { locale, dict } = context;
    return {
        locale,
        dict,
        /** Internal link in the current language: href("/portfolio"). */
        href: (path: string) => localizePath(path, locale),
    };
}
