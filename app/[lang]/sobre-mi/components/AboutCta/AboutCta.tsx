"use client";

import { AccentedText, RollingLink } from "@/components";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { CONTACT, CV } from "@/lib/site";
import { motion } from "motion/react";

export function AboutCta() {
    const { dict, locale } = useI18n();
    const t = dict.about;

    return (
        <motion.div
            className="mx-10 flex flex-col gap-8 border-t border-white/20 pt-16 mobile:mx-5 mobile:gap-6 mobile:pt-10"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <span className="font-instrument-serif text-sm tracking-widest uppercase opacity-60 mobile:text-xs">
                {t.available}
            </span>

            <div className="grid grid-cols-2 items-end gap-12 mobile:grid-cols-1 mobile:gap-6">
                <h2 className="font-archivo text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.9] tracking-tight uppercase">
                    <AccentedText
                        text={t.cta.text}
                        accentIndices={t.cta.accent}
                    />
                </h2>

                <div className="flex flex-col gap-6">
                    <p className="text-base font-light text-white/70">
                        {t.ctaBody}
                    </p>

                    <div className="flex gap-8">
                        <RollingLink
                            href={`mailto:${CONTACT.email}`}
                            className="text-base text-white"
                        >
                            {dict.actions.contact}
                        </RollingLink>
                        <RollingLink
                            href={CV[locale].href}
                            download={CV[locale].fileName}
                            className="text-base text-white"
                        >
                            {dict.actions.downloadCv}
                        </RollingLink>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
