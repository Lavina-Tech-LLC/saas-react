/**
 * LM3 §6 — Material 3's easing curves. Stylesheets read them as `--m3-ease-*` (published by theme.ts); script takes the
 * values here, since a Web Animations keyframe can't read a CSS variable.
 */
export const EASE = {
  /** Most motion: a fold, a slide, a state that changes. */
  standard: 'cubic-bezier(0.2, 0, 0, 1)',
  /** What enters the screen: the phones' full-screen dialogs. */
  emphasizedDecelerate: 'cubic-bezier(0.05, 0.7, 0.1, 1)',
  /** What leaves the screen: a dialog fading out, the phones' full-screen dialogs going down. */
  emphasizedAccelerate: 'cubic-bezier(0.3, 0, 0.8, 0.15)',
  /** M3's legacy curve, where a motion spec names it (the circular loader's arcs, the skeleton's shimmer). */
  legacy: 'cubic-bezier(0.4, 0, 0.2, 1)',
} as const;

/**
 * LM3 §6 — M3 Expressive's springs, as Compose Material 3 defines them (ExpressiveMotionTokens: a damping ratio and a
 * stiffness each): spatial ones move, resize and reshape and may overshoot; effects ones change color and opacity and
 * never do. CSS has no springs, so each is a `linear()` curve over the time it takes to settle — the same curves as the
 * LM3 website kit's (frontend/astro/lm3 build/motion.ts). Stylesheets read them as `--m3-spring-<name>` and
 * `--m3-spring-<name>-duration` (published by theme.ts).
 */
export const SPRING = {
  'fast-spatial': {
    easing:
      'linear(0, 0.0307, 0.1098, 0.2196, 0.3453, 0.4755, 0.6012, 0.7163, 0.817, 0.9012, 0.9685, 1.0195, 1.0557, 1.0788, 1.0911, 1.0948, 1.0919, 1.0845, 1.0741, 1.0622, 1.0498, 1.0379, 1.027, 1.0174, 1.0094, 1.003, 0.9982, 0.9948, 0.9925, 0.9914, 0.991, 0.9913, 0.992, 0.993, 0.9941, 0.9953, 0.9964, 0.9974, 0.9983, 0.9991, 1)',
    duration: 370,
  },
  'default-spatial': {
    easing:
      'linear(0, 0.0205, 0.073, 0.1462, 0.2313, 0.3214, 0.4117, 0.4986, 0.5797, 0.6535, 0.7193, 0.7769, 0.8264, 0.8683, 0.9031, 0.9316, 0.9544, 0.9724, 0.9862, 0.9966, 1.004, 1.0092, 1.0125, 1.0143, 1.0151, 1.0151, 1.0144, 1.0134, 1.0122, 1.0109, 1.0095, 1.0081, 1.0069, 1.0057, 1.0047, 1.0037, 1.0029, 1.0022, 1.0017, 1.0012, 1)',
    duration: 440,
  },
  'slow-spatial': {
    easing:
      'linear(0, 0.0207, 0.0738, 0.1476, 0.2333, 0.3241, 0.4148, 0.502, 0.5833, 0.6571, 0.7229, 0.7803, 0.8296, 0.8712, 0.9056, 0.9338, 0.9563, 0.9739, 0.9875, 0.9975, 1.0047, 1.0097, 1.0128, 1.0145, 1.0151, 1.015, 1.0143, 1.0133, 1.012, 1.0106, 1.0093, 1.0079, 1.0067, 1.0055, 1.0045, 1.0036, 1.0028, 1.0021, 1.0016, 1.0011, 1)',
    duration: 610,
  },
  'fast-effects': {
    easing:
      'linear(0, 0.0258, 0.0881, 0.1697, 0.2592, 0.3492, 0.4353, 0.5148, 0.5865, 0.6501, 0.7056, 0.7536, 0.7946, 0.8295, 0.859, 0.8837, 0.9043, 0.9215, 0.9357, 0.9475, 0.9572, 0.9652, 0.9717, 0.977, 0.9814, 0.9849, 0.9878, 0.9902, 0.9921, 0.9936, 0.9949, 0.9959, 0.9967, 0.9973, 0.9979, 0.9983, 0.9986, 0.9989, 0.9991, 0.9993, 1)',
    duration: 160,
  },
  'default-effects': {
    easing:
      'linear(0, 0.0246, 0.0842, 0.1628, 0.2495, 0.3374, 0.4219, 0.5005, 0.5719, 0.6356, 0.6916, 0.7402, 0.7822, 0.8181, 0.8486, 0.8743, 0.896, 0.9141, 0.9292, 0.9418, 0.9523, 0.9609, 0.968, 0.9739, 0.9787, 0.9826, 0.9859, 0.9885, 0.9907, 0.9924, 0.9939, 0.995, 0.996, 0.9968, 0.9974, 0.9979, 0.9983, 0.9986, 0.9989, 0.9991, 1)',
    duration: 240,
  },
  'slow-effects': {
    easing:
      'linear(0, 0.0233, 0.0803, 0.1558, 0.2398, 0.3253, 0.4082, 0.4858, 0.5567, 0.6204, 0.6768, 0.7261, 0.7689, 0.8058, 0.8373, 0.8641, 0.8868, 0.906, 0.922, 0.9355, 0.9467, 0.9561, 0.9638, 0.9703, 0.9756, 0.98, 0.9836, 0.9866, 0.989, 0.9911, 0.9927, 0.9941, 0.9952, 0.9961, 0.9968, 0.9974, 0.9979, 0.9983, 0.9986, 0.9989, 1)',
    duration: 330,
  },
} as const;

/** The springs as CSS variables, for theme.ts's cssVariablesResolver. */
export const springVariables = () =>
  Object.fromEntries(
    Object.entries(SPRING).flatMap(([name, { easing, duration }]) => [
      [`--m3-spring-${name}`, easing],
      [`--m3-spring-${name}-duration`, `${duration}ms`],
    ]),
  );
