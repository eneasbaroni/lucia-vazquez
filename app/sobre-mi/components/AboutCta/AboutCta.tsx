"use client";

import { AccentedText, RollingLink } from "@/components";
import { CONTACT, CV } from "@/lib/site";
import { motion } from "motion/react";

export function AboutCta() {
    return (
        <motion.div
            className="mx-10 flex flex-col gap-8 border-t border-white/20 pt-16 mobile:mx-5 mobile:gap-6 mobile:pt-10"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <span className="font-instrument-serif text-sm tracking-widest uppercase opacity-60 mobile:text-xs">
                Disponible para nuevos proyectos
            </span>

            <div className="grid grid-cols-2 items-end gap-12 mobile:grid-cols-1 mobile:gap-6">
                <h2 className="font-archivo text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.9] tracking-tight uppercase">
                    <AccentedText
                        text="Trabajemos juntos"
                        accentIndices={[3, 13]}
                    />
                </h2>

                <div className="flex flex-col gap-6">
                    <p className="text-base font-light text-white/70">
                        Si buscás una diseñadora con experiencia en identidad
                        visual, comunicación y proyectos para la industria
                        creativa, me encantaría conocer tu propuesta.
                    </p>

                    <div className="flex gap-8">
                        <RollingLink
                            href={`mailto:${CONTACT.email}`}
                            className="text-base text-white"
                        >
                            Contactarme
                        </RollingLink>
                        <RollingLink
                            href={CV.href}
                            download={CV.fileName}
                            className="text-base text-white"
                        >
                            Descargar CV
                        </RollingLink>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
