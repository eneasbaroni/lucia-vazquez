/**
 * Shared, module-level state of the page transition curtain.
 *
 * It outlives any component: switching language re-creates the whole
 * [lang] root layout (curtain included), and the new curtain reads this
 * to pick up the transition already in progress.
 */
export const pageTransitionState = {
    isActive: false,
    /** Text the curtain shows (the destination page or language). */
    label: "",
};
