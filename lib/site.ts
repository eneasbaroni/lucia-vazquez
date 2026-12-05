import type { Locale } from "./i18n/config";

export const SITE_NAME = "Lucía Vázquez";
// Update if/when a custom domain replaces this Vercel URL.
export const SITE_URL = "https://lucia-vazquez.vercel.app";

/** CV / resume per language. fileName: the name the browser saves it as. */
export const CV: Record<Locale, { href: string; fileName: string }> = {
    es: { href: "/cv-lucia-vazquez.pdf", fileName: "CV Lucía Vázquez.pdf" },
    en: {
        href: "/resume-lucia-vazquez.pdf",
        fileName: "Resume Lucía Vázquez.pdf",
    },
};

export const CONTACT = {
    email: "luciavazquez.art@gmail.com",
    whatsappLabel: "+54 9 11 2543-1214",
    whatsappHref: "https://wa.me/5491125431214",
    instagramLabel: "@luxciart",
    instagramHref: "https://instagram.com/luxciart",
    linkedinLabel: "Lucía Vázquez Leal",
    linkedinHref: "https://www.linkedin.com/in/luc%C3%ADa-v%C3%A1zquez-leal-99222a285",
};
