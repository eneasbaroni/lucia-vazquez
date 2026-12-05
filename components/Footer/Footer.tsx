import { getI18n } from "@/lib/i18n/server";
import { CONTACT, CV } from "@/lib/site";

export async function Footer() {
    const { locale, dict } = await getI18n();
    const t = dict.footer;
    const year = new Date().getFullYear();

    return (
        <footer className="sticky bottom-0 z-0 flex h-dvh w-full flex-col justify-end gap-10 bg-white px-10 py-14 text-black mobile:gap-6 mobile:px-5 mobile:py-10">
            <div className="flex items-end justify-between gap-10 mobile:flex-col mobile:items-start mobile:gap-4">
                <p className="max-w-xs text-base font-light text-black/60 mobile:text-xs">
                    {t.closing}
                </p>

                <h2 className="font-archivo text-right text-[clamp(3rem,10vw,9rem)] leading-[0.85] tracking-tight uppercase mobile:text-left">
                    Lucí
                    <span className="font-lacquer lowercase text-[1.167em] leading-[0.85]">
                        a
                    </span>
                    <br />
                    Váz
                    <span className="font-lacquer lowercase text-[1.167em] leading-[0.1]">
                        q
                    </span>
                    uez
                </h2>
            </div>

            <div className="grid grid-cols-4 gap-8 border-t border-black/20 pt-8 text-sm mobile:grid-cols-2 mobile:gap-x-5 mobile:gap-y-3 mobile:text-xs">
                <div className="flex flex-col gap-1 mobile:order-1 mobile:gap-0">
                    <span className="font-medium">{t.basedIn}</span>
                    <span className="text-black/60">{t.location}</span>
                </div>

                <div className="flex flex-col gap-1 mobile:order-3 mobile:col-span-2 mobile:gap-0">
                    <span className="font-medium">{t.email}</span>
                    <a
                        href={`mailto:${CONTACT.email}`}
                        className="text-black/60 hover:text-black break-words"
                    >
                        {CONTACT.email}
                    </a>
                    <span className="mt-2 font-medium mobile:mt-1">
                        {t.whatsapp}
                    </span>
                    <a
                        href={CONTACT.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-black/60 hover:text-black"
                    >
                        {CONTACT.whatsappLabel}
                    </a>
                </div>

                <div className="flex flex-col gap-1 mobile:order-2 mobile:gap-0">
                    <span className="font-medium">{t.instagram}</span>
                    <a
                        href={CONTACT.instagramHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-black/60 hover:text-black"
                    >
                        {CONTACT.instagramLabel}
                    </a>
                    <span className="mt-2 font-medium mobile:mt-1">
                        {t.linkedin}
                    </span>
                    <a
                        href={CONTACT.linkedinHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-black/60 hover:text-black"
                    >
                        {CONTACT.linkedinLabel}
                    </a>
                    <span className="mt-2 font-medium mobile:mt-1">{t.cv}</span>
                    <a
                        href={CV[locale].href}
                        download={CV[locale].fileName}
                        className="text-black/60 hover:text-black"
                    >
                        {dict.actions.downloadCv}
                    </a>
                </div>

                <div className="flex flex-col items-center gap-6 justify-self-end text-center mobile:order-4 mobile:col-span-2 mobile:mt-3 mobile:gap-3 mobile:justify-self-stretch mobile:border-t mobile:border-black/20 mobile:pt-6">
                    <span
                        role="img"
                        aria-label={t.logoAlt}
                        className="block h-16 w-[52px] bg-black mobile:h-12 mobile:w-[39px] mask-[url(/images/logotipo.svg)] mask-contain mask-center mask-no-repeat"
                    />
                    <span className="flex flex-col gap-1 text-black/60">
                        <span>© {year} Lucía Vázquez</span>
                        <span className="text-xs mobile:text-[0.65rem]">
                            {dict.tagline}
                        </span>
                    </span>
                </div>
            </div>
        </footer>
    );
}
