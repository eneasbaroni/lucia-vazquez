import { AccentedText, PageHero } from "@/components";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutMe } from "./components";

export async function generateMetadata({
    params,
}: PageProps<"/[lang]/sobre-mi">): Promise<Metadata> {
    const { lang } = await params;
    if (!isLocale(lang)) return {};
    const t = getDictionary(lang).about;
    return {
        title: t.metaTitle,
        description: t.description,
        alternates: alternatesFor("/sobre-mi", lang),
    };
}

export default async function SobreMi({
    params,
}: PageProps<"/[lang]/sobre-mi">) {
    const { lang } = await params;
    if (!isLocale(lang)) notFound();
    const t = getDictionary(lang).about;

    return (
        <main className="flex flex-1 flex-col bg-white">
            <PageHero
                image="/images/about/about_01.jpg"
                title={
                    <AccentedText
                        text={t.title.text}
                        accentIndices={t.title.accent}
                    />
                }
                description={t.description}
            />

            <AboutMe />
        </main>
    );
}
