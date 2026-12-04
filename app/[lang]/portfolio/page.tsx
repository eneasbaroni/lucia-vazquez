import { AccentedText, PageHero } from "@/components";
import { getCategories, getPortfolio } from "@/lib/content";
import { alternatesFor, getDictionary, isLocale } from "@/lib/i18n";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortfolioList } from "./components";

export async function generateMetadata({
    params,
}: PageProps<"/[lang]/portfolio">): Promise<Metadata> {
    const { lang } = await params;
    if (!isLocale(lang)) return {};
    const t = getDictionary(lang).portfolio;
    return {
        title: t.metaTitle,
        description: t.description,
        alternates: alternatesFor("/portfolio", lang),
    };
}

export default async function Portfolio({
    params,
    searchParams,
}: PageProps<"/[lang]/portfolio">) {
    const { lang } = await params;
    if (!isLocale(lang)) notFound();
    const { categoria } = await searchParams;
    const t = getDictionary(lang).portfolio;

    const portfolio = getPortfolio(lang);
    const filteredPortfolio =
        typeof categoria === "string"
            ? portfolio.filter((project) =>
                  project.categories.includes(categoria),
              )
            : portfolio;

    return (
        <main className="flex flex-1 flex-col bg-lv-cream">
            <PageHero
                title={
                    <AccentedText
                        text={t.title.text}
                        accentIndices={t.title.accent}
                    />
                }
                description={t.description}
            />

            <PortfolioList
                projects={filteredPortfolio}
                categories={getCategories(lang)}
            />
        </main>
    );
}
