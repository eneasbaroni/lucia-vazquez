import type { Metadata } from "next";
import { Archivo, Instrument_Serif, Lacquer } from "next/font/google";
import { notFound } from "next/navigation";
import {
    IntroReveal,
    LanguageSwitcher,
    Menu,
    PageTransition,
    SmoothScroll,
} from "@/components";
// Server-only (they read the locale with next/root-params), so they stay
// out of the @/components barrel that Client Components import from.
import { Footer } from "@/components/Footer/Footer";
import { Logo } from "@/components/Logo/Logo";
import {
    alternatesFor,
    getDictionary,
    isLocale,
    LOCALES,
} from "@/lib/i18n";
import { I18nProvider } from "@/lib/i18n/I18nProvider";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "../globals.css";

const archivo = Archivo({
    subsets: ["latin"],
    variable: "--font-archivo",
    axes: ["wdth"],
});

const instrumentSerif = Instrument_Serif({
    subsets: ["latin"],
    variable: "--font-instrument-serif",
    weight: ["400"],
});

const lacquer = Lacquer({
    subsets: ["latin"],
    variable: "--font-lacquer",
    weight: ["400"],
});

// Both languages are prerendered; any other first segment is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
    return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
    params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
    const { lang } = await params;
    if (!isLocale(lang)) return {};
    const { meta } = getDictionary(lang);
    // app/opengraph-image.tsx sits above the [lang] root layout, so it is
    // not picked up automatically: point every page at it.
    const shareImage = { url: "/opengraph-image", width: 1200, height: 630 };

    return {
        metadataBase: new URL(SITE_URL),
        title: {
            default: meta.title,
            template: `%s | ${SITE_NAME}`,
        },
        description: meta.description,
        alternates: alternatesFor("/", lang),
        openGraph: {
            title: meta.title,
            description: meta.description,
            url: SITE_URL,
            siteName: SITE_NAME,
            locale: meta.ogLocale,
            type: "website",
            images: [shareImage],
        },
        twitter: {
            card: "summary_large_image",
            title: meta.title,
            description: meta.description,
            images: [shareImage],
        },
    };
}

export default async function RootLayout({
    children,
    params,
}: LayoutProps<"/[lang]">) {
    const { lang } = await params;
    if (!isLocale(lang)) notFound();
    const dict = getDictionary(lang);

    return (
        <html
            lang={lang}
            data-scroll-behavior="smooth"
            className={`${archivo.variable} ${instrumentSerif.variable} ${lacquer.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <I18nProvider locale={lang} dict={dict}>
                    <SmoothScroll />
                    <Logo />
                    <Menu />
                    <LanguageSwitcher />
                    <PageTransition />
                    <IntroReveal />
                    {children}
                    <Footer />
                </I18nProvider>
            </body>
        </html>
    );
}
