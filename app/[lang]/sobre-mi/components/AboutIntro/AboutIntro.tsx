"use client";

import { AccentedText } from "@/components";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { motion } from "motion/react";

export function AboutIntro() {
    const t = useI18n().dict.about;

    return (
        <motion.div
            className="flex flex-col gap-8 px-10 mobile:gap-6 mobile:px-5"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <h2 className="font-archivo text-[clamp(2rem,4vw,3.5rem)] leading-[0.95] tracking-tight uppercase">
                <AccentedText
                    text={t.greeting.text}
                    accentIndices={t.greeting.accent}
                />
            </h2>

            <div className="grid grid-cols-2 gap-x-12 gap-y-6 mobile:grid-cols-1">
                {t.paragraphs.map((paragraph) => (
                    <p
                        key={paragraph}
                        className="text-base font-light text-white/70"
                    >
                        {paragraph}
                    </p>
                ))}
            </div>

            <p className="font-instrument-serif max-w-3xl text-[clamp(1.5rem,2.5vw,2.25rem)] leading-tight text-white mobile:text-xl">
                {t.quote}
            </p>
        </motion.div>
    );
}
