import { AccentedText, GrainOverlay, RollingLink } from "@/components";
import { CV, TAGLINE } from "@/lib/site";
import Image from "next/image";

const DISCIPLINES = [
    { text: "Diseñadora Gráfica", accentIndices: [3, 14] },
    { text: "Directora de Arte", accentIndices: [2, 14] },
    { text: "Artista Visual", accentIndices: [1, 12] },
];

export function Hero() {
    return (
        <section className="relative h-dvh w-full overflow-hidden text-white">
            <Image
                src="/images/hero/Hero-imgB.png"
                alt=""
                fill
                priority
                sizes="100vw"
                className="absolute inset-0 object-cover object-top"
            />

            <GrainOverlay mobileTileSize={180} mobileOpacity={0.1} />

            <div className="pointer-events-none absolute inset-0 bg-black/40" />

            <div className="absolute inset-0 flex items-center justify-center mobile:pb-[18dvh]">
                <h1 className="sr-only">Lucía Vázquez — {TAGLINE}</h1>
                <span
                    aria-hidden="true"
                    className="block h-[42dvh] w-[34dvh] bg-white mobile:h-[30dvh] mobile:w-[24dvh] mask-[url(/images/isologo.svg)] mask-contain mask-center mask-no-repeat"
                />
            </div>

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-10 px-10 pb-12 mobile:flex-col mobile:items-center mobile:gap-5 mobile:px-5 mobile:pb-8">
                <p className="font-archivo flex flex-wrap items-center gap-x-4 gap-y-1 text-[clamp(0.875rem,1.2vw,1.125rem)] leading-none font-black tracking-tight [word-spacing:0.25em] uppercase text-white [font-stretch:80%] pb-1 mobile:order-1 mobile:justify-center mobile:gap-x-2.5 mobile:pb-0 mobile:text-sm">
                    {DISCIPLINES.map((discipline, index) => (
                        <span
                            key={discipline.text}
                            className="flex items-center gap-4 mobile:gap-2.5"
                        >
                            {index > 0 && (
                                <span
                                    aria-hidden="true"
                                    className="block size-1.5 rounded-full bg-current"
                                />
                            )}
                            {/* Plain inline wrapper: inside the flex row each
                                text run / script letter would otherwise become
                                its own flex item and get pulled apart by gap. */}
                            <span>
                                <AccentedText
                                    text={discipline.text}
                                    accentIndices={discipline.accentIndices}
                                />
                            </span>
                        </span>
                    ))}
                </p>

                <div className="flex max-w-sm flex-col items-end gap-5 text-right mobile:order-2 mobile:items-center mobile:gap-4 mobile:text-center">
                    <p className="text-sm font-bold text-white/70 mobile:text-xs mobile:text-white/80">
                        Diseño identidades visuales, branding, dirección de arte
                        y comunicación visual para la industria musical, el
                        entretenimiento y proyectos culturales.
                    </p>

                    <div className="flex gap-8 mobile:gap-6">
                        <RollingLink
                            href="/portfolio"
                            className="text-base text-white"
                        >
                            Ver Portfolio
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
        </section>
    );
}
