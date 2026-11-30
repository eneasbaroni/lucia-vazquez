import { useMotionValueEvent, type MotionValue } from "motion/react";
import { useState } from "react";

type StackGeometry = {
    index: number;
    total: number;
    /** Height of each sticky card, in vh. */
    sectionVh: number;
    /** Each card's slot: its height plus the hold spacer after it, in vh. */
    cardUnitVh: number;
};

/**
 * Whether a card of a sticky stack can actually be seen.
 *
 * Covered cards stay pinned inside the viewport, so for the browser
 * (and IntersectionObserver) they are still "on screen" — without this,
 * every covered card would keep playing its videos underneath.
 * A card shows from when it starts sliding in until the next card has
 * fully covered it.
 */
export function useStackCardVisible(
    scrollYProgress: MotionValue<number>,
    { index, total, sectionVh, cardUnitVh }: StackGeometry,
) {
    const scrollableVh = total * cardUnitVh - sectionVh;
    const enter = (index * cardUnitVh - sectionVh) / scrollableVh;
    // The last card is never covered: its exit lands past 1.
    const exit = ((index + 1) * cardUnitVh) / scrollableVh;

    const isVisibleAt = (progress: number) =>
        progress > enter && progress < exit;

    const [isVisible, setIsVisible] = useState(() =>
        isVisibleAt(scrollYProgress.get()),
    );
    useMotionValueEvent(scrollYProgress, "change", (progress) =>
        setIsVisible(isVisibleAt(progress)),
    );

    return isVisible;
}
