"use client";

import { GrainOverlay } from "@/components/GrainOverlay/GrainOverlay";
import { CURTAIN_EASE, NAV_ITEMS } from "@/components/Menu/constants";
import portfolio from "@/data/portfolio.json";
import { stripLocale, type Dictionary } from "@/lib/i18n";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { pageTransitionState } from "@/lib/pageTransitionState";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const HOLD_MS = 1000;
const CURTAIN_DURATION = 0.7;

function getPageName(pathname: string, dict: Dictionary) {
    const path = stripLocale(pathname);

    // Artist detail pages show the artist, not just "Portfolio".
    const project = portfolio.find(
        (item) => path === `/portfolio/${item.slug}`,
    );
    if (project) return project.client;

    const match = NAV_ITEMS.find((item) =>
        item.href === "/" ? path === "/" : path.startsWith(item.href),
    );

    return match ? dict.nav[match.key].text : "";
}

export function PageTransition() {
    const pathname = usePathname();
    const { dict } = useI18n();
    // Switching language mounts a brand-new layout, and this curtain with
    // it, mid-transition: start up (with the same text) instead of hidden,
    // so it still lifts with its animation instead of vanishing.
    const [isTransitioning, setIsTransitioning] = useState(
        () => pageTransitionState.isActive,
    );
    const [pageName, setPageName] = useState(() =>
        pageTransitionState.isActive
            ? pageTransitionState.label
            : getPageName(pathname, dict),
    );

    // Fires as soon as an internal link is clicked, before Next.js navigates,
    // so the overlay is already in place when the menu curtain retracts.
    useEffect(() => {
        function handleClick(event: MouseEvent) {
            const anchor = (event.target as HTMLElement)?.closest("a");
            if (!anchor) return;

            const href = anchor.getAttribute("href");
            if (
                !href ||
                !href.startsWith("/") ||
                anchor.target === "_blank" ||
                // A file download (the CV) never navigates: no curtain.
                anchor.hasAttribute("download")
            )
                return;

            const url = new URL(href, window.location.href);
            if (url.pathname === pathname) return;

            // The language switcher names the language instead of the page.
            const label =
                anchor.dataset.transitionLabel ??
                getPageName(url.pathname, dict);
            setPageName(label);
            setIsTransitioning(true);
            pageTransitionState.isActive = true;
            pageTransitionState.label = label;
        }

        document.addEventListener("click", handleClick);
        return () => document.removeEventListener("click", handleClick);
    }, [pathname, dict]);

    // app/template.tsx dispatches this once the new route has actually
    // mounted (a Next.js-guaranteed remount per navigation, unlike relying
    // on usePathname() here, which updates inconsistently mid-navigation).
    useEffect(() => {
        function handleReady() {
            const timeout = setTimeout(() => {
                pageTransitionState.isActive = false;
                setIsTransitioning(false);
                window.dispatchEvent(new Event("page-transition-lift"));
            }, HOLD_MS);

            return () => clearTimeout(timeout);
        }

        window.addEventListener("page-transition-ready", handleReady);
        return () =>
            window.removeEventListener("page-transition-ready", handleReady);
    }, []);

    return (
        <AnimatePresence>
            {isTransitioning && (
                <motion.div
                    key="page-transition"
                    className="fixed inset-0 z-[35] flex items-center justify-center bg-black text-white"
                    initial={{ y: 0 }}
                    animate={{ y: 0 }}
                    exit={{
                        y: "-100%",
                        transition: {
                            duration: CURTAIN_DURATION,
                            ease: CURTAIN_EASE,
                        },
                    }}
                >
                    <GrainOverlay opacity={0.08} />

                    <span className="font-archivo text-2xl mobile:text-sm uppercase tracking-tight">
                        {pageName}
                    </span>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
