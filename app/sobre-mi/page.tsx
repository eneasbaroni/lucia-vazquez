import { PageHero } from "@/components";
import type { Metadata } from "next";
import { AboutMe } from "./components";

export const metadata: Metadata = {
    title: "Sobre mí",
    description:
        "Artista visual y diseñadora gráfica: identidad visual, branding, dirección de arte y comunicación, con una mirada que nace en la pintura al óleo realista.",
};

export default function SobreMi() {
    return (
        <main className="flex flex-1 flex-col bg-white">
            <PageHero
                /* image="/images/portfolio.jpg" */
                image="/images/about/about_00.png"
                title={
                    <>
                        S
                        <span className="font-lacquer lowercase text-[3.5rem] leading-[0.1]">
                            o
                        </span>
                        bre m
                        <span className="font-lacquer lowercase text-[3.5rem] leading-[0.1]">
                            í
                        </span>
                    </>
                }
                description="Artista visual y diseñadora gráfica: identidad visual, branding, dirección de arte y comunicación, con una mirada que nace en la pintura al óleo realista."
            />

            <AboutMe />
        </main>
    );
}
