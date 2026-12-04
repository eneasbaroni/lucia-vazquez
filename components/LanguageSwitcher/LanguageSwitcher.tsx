"use client";

import {
    LOCALE_COOKIE,
    LOCALE_COOKIE_MAX_AGE,
    LOCALES,
    localizePath,
    stripLocale,
    type Locale,
} from "@/lib/i18n";
import { useI18n } from "@/lib/i18n/I18nProvider";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, type ReactNode } from "react";

/** Saves the choice; proxy.ts reads it, so later visits open in it. */
function rememberChoice(locale: Locale) {
    document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
}

/** Two round flags, fixed top-right: the same page in the other language. */
export function LanguageSwitcher() {
    const pathname = usePathname();
    const { locale, dict } = useI18n();
    const path = stripLocale(pathname);

    return (
        <nav
            aria-label={dict.language.switcherLabel}
            className="fixed top-5 right-6 z-70 flex gap-2 mobile:top-5 mobile:right-5 mobile:gap-1.5"
        >
            {LOCALES.map((target) => {
                const isCurrent = target === locale;
                const label = dict.language[target];
                return (
                    <Link
                        key={target}
                        href={localizePath(path, target)}
                        hrefLang={target}
                        lang={target}
                        aria-label={label}
                        aria-current={isCurrent ? "true" : undefined}
                        title={label}
                        // The cookie must be set before the request leaves;
                        // a prefetch made earlier would carry the old one.
                        prefetch={false}
                        // Read by PageTransition: its curtain names the language.
                        data-transition-label={label}
                        onClick={(event) => {
                            if (isCurrent) {
                                event.preventDefault();
                                return;
                            }
                            rememberChoice(target);
                        }}
                        className={`block size-6 overflow-hidden rounded-full shadow-[0_0_0_1px_rgb(0_0_0/0.15)] transition-[opacity,scale] duration-300 mobile:size-5 ${
                            isCurrent
                                ? "pointer-events-none opacity-100"
                                : "opacity-45 hover:scale-110 hover:opacity-100"
                        }`}
                    >
                        {target === "es" ? <ArgentinaFlag /> : <UkFlag />}
                    </Link>
                );
            })}
        </nav>
    );
}

function Flag({ viewBox, children }: { viewBox: string; children: ReactNode }) {
    return (
        <svg
            viewBox={viewBox}
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="block h-full w-full"
        >
            {children}
        </svg>
    );
}

function ArgentinaFlag() {
    return (
        <Flag viewBox="0 0 30 30">
            <rect width="30" height="10" fill="#74ACDF" />
            <rect y="10" width="30" height="10" fill="#FFFFFF" />
            <rect y="20" width="30" height="10" fill="#74ACDF" />
            <circle cx="15" cy="15" r="2.6" fill="#F6B40E" />
        </Flag>
    );
}

function UkFlag() {
    // Unique per instance: two clip paths with the same id would collide.
    const id = useId();
    const frame = `${id}-frame`;
    const diagonals = `${id}-diagonals`;

    return (
        <Flag viewBox="0 0 60 30">
            <clipPath id={frame}>
                <path d="M0,0 v30 h60 v-30 z" />
            </clipPath>
            <clipPath id={diagonals}>
                <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
            </clipPath>
            <g clipPath={`url(#${frame})`}>
                <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
                <path d="M0,0 L60,30 M60,0 L0,30" stroke="#FFFFFF" strokeWidth="6" />
                <path
                    d="M0,0 L60,30 M60,0 L0,30"
                    clipPath={`url(#${diagonals})`}
                    stroke="#C8102E"
                    strokeWidth="4"
                />
                <path d="M30,0 v30 M0,15 h60" stroke="#FFFFFF" strokeWidth="10" />
                <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
            </g>
        </Flag>
    );
}
