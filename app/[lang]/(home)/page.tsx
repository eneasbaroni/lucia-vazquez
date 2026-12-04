import { alternatesFor, isLocale } from "@/lib/i18n";
import type { Metadata } from "next";
import { Hero, WhatIDo } from "./components";

export async function generateMetadata({
    params,
}: PageProps<"/[lang]">): Promise<Metadata> {
    const { lang } = await params;
    return isLocale(lang) ? { alternates: alternatesFor("/", lang) } : {};
}

export default function Home() {
    return (
        <main className="flex flex-1 flex-col bg-white">
            <Hero />
            <WhatIDo />
        </main>
    );
}
