"use client";

import { motion } from "motion/react";

export function AboutIntro() {
    return (
        <motion.div
            className="flex flex-col gap-8 px-10 mobile:gap-6 mobile:px-5"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <h2 className="font-archivo text-[clamp(2rem,4vw,3.5rem)] leading-[0.95] tracking-tight uppercase">
                H
                <span className="font-lacquer lowercase text-[1.167em] leading-[0.1]">
                    o
                </span>
                la, soy Lucí
                <span className="font-lacquer lowercase text-[1.167em] leading-[0.1]">
                    a
                </span>
            </h2>

            <div className="grid grid-cols-2 gap-x-12 gap-y-6 mobile:grid-cols-1">
                <p className="text-base font-light text-white/70">
                    Soy Lucía Vázquez, artista visual y diseñadora gráfica
                    argentina. Nací en la provincia de Córdoba y actualmente
                    vivo en la Ciudad Autónoma de Buenos Aires, donde desarrollo
                    proyectos de identidad visual, branding, dirección de arte y
                    comunicación para la industria musical, el entretenimiento y
                    proyectos culturales.
                </p>

                <p className="text-base font-light text-white/70">
                    Mi recorrido comenzó en las artes plásticas,
                    especializándome en pintura al óleo realista y desarrollando
                    una mirada enfocada en la composición, la narrativa visual y
                    la construcción de identidad. Hoy traslado esa sensibilidad
                    artística al diseño, creando proyectos que combinan
                    creatividad, estrategia y una sólida propuesta visual.
                </p>
            </div>

            <p className="font-instrument-serif max-w-3xl text-[clamp(1.5rem,2.5vw,2.25rem)] leading-tight text-white mobile:text-xl">
                Creo en el diseño como una herramienta para comunicar,
                emocionar y construir identidad.
            </p>
        </motion.div>
    );
}
