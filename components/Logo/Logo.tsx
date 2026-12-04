import { localizePath } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n/server";
import Link from "next/link";

export async function Logo() {
    const { locale, dict } = await getI18n();

    return (
        <Link
            href={localizePath("/", locale)}
            aria-label={dict.nav.goHome}
            className="fixed top-5 left-6 z-70 block h-9 w-6 mix-blend-difference mobile:h-7 mobile:w-5"
        >
            <span
                className="block h-full w-full bg-white mask-[url(/images/isotipo.svg)] mask-contain mask-center mask-no-repeat"
            />
        </Link>
    );
}
