"use client";

import { motion } from "motion/react";
import Link from "next/link";
import type { ReactNode } from "react";

type RollingLinkProps = {
    href: string;
    children: ReactNode;
    /** Size / color / alignment classes. */
    className?: string;
    /** File name to save as: makes it a download link. */
    download?: string;
};

const ROLL = "block h-[1em] overflow-hidden leading-none";

/** The site's text link: on hover the label rolls up into a copy of itself. */
export function RollingLink({
    href,
    children,
    className = "",
    download,
}: RollingLinkProps) {
    const classes = `font-archivo block h-[1em] overflow-hidden font-black tracking-normal [font-stretch:70%] ${className}`;
    const label = (
        <motion.span
            className="flex flex-col"
            whileHover={{
                y: "-50%",
                transition: { duration: 0.3, ease: "easeInOut" },
            }}
        >
            <span className={ROLL}>{children}</span>
            <span aria-hidden="true" className={ROLL}>
                {children}
            </span>
        </motion.span>
    );

    const isExternal = /^(https?:|mailto:)/.test(href);
    if (download !== undefined || isExternal) {
        return (
            <a
                href={href}
                download={download}
                className={classes}
                {...(href.startsWith("http") && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                })}
            >
                {label}
            </a>
        );
    }

    return (
        <Link href={href} className={classes}>
            {label}
        </Link>
    );
}
