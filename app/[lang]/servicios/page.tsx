import { AccentedText, PageHero } from "@/components";
import { getServices } from "@/lib/content";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicesStack } from "./components";

export async function generateMetadata({
    params,
}: PageProps<"/[lang]/servicios">): Promise<Metadata> {
    const { lang } = await params;
    if (!isLocale(lang)) return {};
    const t = getDictionary(lang).services;
    return {
        title: t.metaTitle,
        description: t.description,
        alternates: alternatesFor("/servicios", lang),
    };
}

export default async function Servicios({
    params,
}: PageProps<"/[lang]/servicios">) {
    const { lang } = await params;
    if (!isLocale(lang)) notFound();
    const t = getDictionary(lang).services;

    return (
        <main className="flex flex-1 flex-col bg-white">
            <PageHero
                image="/images/services/portada.jpg"
                title={
                    <AccentedText
                        text={t.title.text}
                        accentIndices={t.title.accent}
                    />
                }
                description={t.description}
            />

            <ServicesStack services={getServices(lang)} />
        </main>
    );
}
