import type { PortfolioItem } from "@/lib/types";
import { MediaMarquee } from "../MediaMarquee/MediaMarquee";
import { ProjectInfo } from "../ProjectInfo/ProjectInfo";

type PortfolioCardMobileProps = {
    project: PortfolioItem;
};

/** Featured project on mobile: no stacking, just the strip and the text. */
export function PortfolioCardMobile({ project }: PortfolioCardMobileProps) {
    return (
        <div className="flex w-full flex-col gap-3 px-5 pb-10">
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-md">
                <MediaMarquee
                    media={project.media}
                    alt={project.client}
                    sizes="50vw"
                />
            </div>

            <ProjectInfo project={project} />
        </div>
    );
}
