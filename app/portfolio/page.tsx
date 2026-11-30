import { PageHero } from "@/components";
import portfolioData from "@/data/portfolio.json";
import type { PortfolioItem } from "@/lib/types";
import type { Metadata } from "next";
import { PortfolioList } from "./components";

const portfolio = portfolioData as PortfolioItem[];

const DESCRIPTION =
    "Identidad visual, dirección de arte, diseño gráfico y contenido para artistas como Soui Uno, Q'Lokura, Serú Girán y Caballeros de la Quema.";

export const metadata: Metadata = {
    title: "Portfolio",
    description: DESCRIPTION,
};

type PortfolioProps = {
    searchParams: Promise<{ categoria?: string }>;
};

export default async function Portfolio({ searchParams }: PortfolioProps) {
    const { categoria } = await searchParams;

    const filteredPortfolio = categoria
        ? portfolio.filter((project) => project.categories.includes(categoria))
        : portfolio;

    return (
        <main className="flex flex-1 flex-col bg-lv-cream">
            <PageHero
                title={
                    <>
                        P
                        <span className="font-lacquer lowercase text-[3.5rem] leading-[0.1]">
                            o
                        </span>
                        rtf
                        <span className="font-lacquer lowercase text-[3.5rem] leading-[0.1]">
                            o
                        </span>
                        lio
                    </>
                }
                description={DESCRIPTION}
            />

            <PortfolioList projects={filteredPortfolio} />
        </main>
    );
}
