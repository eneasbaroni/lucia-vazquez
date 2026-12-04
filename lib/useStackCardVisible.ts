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

// How much of a card the next one must cover before it counts as gone.
const COVERED_AT = 0.5;

/**
 * Whether a card of a sticky stack is the one being looked at.
 *
 * Covered cards stay pinned inside the viewport, so for the browser
 * (and IntersectionObserver) they are still "on screen" — without this,
 * every covered card would keep playing its videos underneath.
 * A card is active from when it starts sliding in until the next card
 * has covered half of it: by then the attention is on the new one.
 */
export function useStackCardVisible(
    scrollYProgress: MotionValue<number>,
    { index, total, sectionVh, cardUnitVh }: StackGeometry,
) {
    const scrollableVh = total * cardUnitVh - sectionVh;
    const enter = (index * cardUnitVh - sectionVh) / scrollableVh;
    // The next card reaches the top after (index + 1) * cardUnitVh of
    // scroll; it has covered COVERED_AT of this one that much earlier.
    // The last card is never covered: its exit lands past 1.
    const exit =
        ((index + 1) * cardUnitVh - sectionVh * COVERED_AT) / scrollableVh;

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
