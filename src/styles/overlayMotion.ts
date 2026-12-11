import type { TransitionOverride } from '@mantine/core';

import { EASE, SPRING } from './motion';

/**
 * LM3 §6 — how overlays come and go, as M3 Expressive moves them (Compose Material 3's Menu, Tooltip, sheets and drawer;
 * Android's Material3Expressive dialog), as Mantine transitions. A Mantine transition has one duration and one curve;
 * a custom one sets its own per property in its styles, so one spring moves it and another fades it. `duration` and
 * `exitDuration` are when Mantine mounts and unmounts it: the longest of its curves in, the fade out.
 */

/** A spring's curve and time, as CSS reads them (theme.ts publishes the variables from `SPRING`). */
const curve = (name: keyof typeof SPRING) => `var(--m3-spring-${name})`;
const time = (name: keyof typeof SPRING) => `var(--m3-spring-${name}-duration)`;

/** Android's dialog comes in over 400ms (M3's medium4) on the emphasized decelerate curve and fades out over 150ms
 *  (short3) on the emphasized accelerate one (m3_motion_fade_enter, m3_motion_fade_exit); a full-screen one goes down
 *  over 200ms (short4), M3's pair for leaving the screen. */
const DIALOG_IN_MS = 400;
const DIALOG_OUT_MS = 150;
const FULL_SCREEN_OUT_MS = 200;

/**
 * Menus, popovers, option lists and hover cards (Compose's DropdownMenu): from 80% at the side they open from
 * (globals.css sets the origin from Mantine's `data-position`), the scale on the fast spatial spring and the fade on the
 * fast effects one; out the same way back, gone once faded. Tooltips (Compose's TooltipBox) the same about their centre.
 */
export const POPUP_MOTION: TransitionOverride = {
  transition: {
    in: { opacity: 1, transform: 'scale(1)' },
    out: { opacity: 0, transform: 'scale(0.8)' },
    common: {
      transitionDuration: `${time('fast-spatial')}, ${time('fast-effects')}`,
      transitionTimingFunction: `${curve('fast-spatial')}, ${curve('fast-effects')}`,
    },
    transitionProperty: 'transform, opacity',
  },
  duration: SPRING['fast-spatial'].duration,
  exitDuration: SPRING['fast-effects'].duration,
};

/**
 * A centred dialog (Android's Material3Expressive dialog), as the website kit's: it grows from 80% about its centre as it
 * fades in, over 400ms on the emphasized decelerate curve; it only fades out, over 150ms on the emphasized accelerate
 * one — its scale holds until it has faded (`steps(1, end)`). The scrim takes `duration` and `timingFunction` (Mantine
 * fades it with the dialog).
 */
export const DIALOG_MOTION: TransitionOverride = {
  transition: {
    in: {
      opacity: 1,
      transform: 'scale(1)',
      transitionDuration: `${DIALOG_IN_MS}ms`,
      transitionTimingFunction: EASE.emphasizedDecelerate,
    },
    out: {
      opacity: 0,
      transform: 'scale(0.8)',
      transitionDuration: `${DIALOG_OUT_MS}ms`,
      transitionTimingFunction: `${EASE.emphasizedAccelerate}, steps(1, end)`,
    },
    transitionProperty: 'opacity, transform',
  },
  duration: DIALOG_IN_MS,
  exitDuration: DIALOG_OUT_MS,
  timingFunction: EASE.emphasizedDecelerate,
};

/**
 * The phones' full-screen dialog, as the website kit's: the whole surface rises from the bottom edge over 400ms on the
 * emphasized decelerate curve — no spring, so it never bounces past the window's top — and goes back down over 200ms on
 * the emphasized accelerate one.
 */
export const FULL_SCREEN_MOTION: TransitionOverride = {
  transition: {
    in: {
      transform: 'translateY(0)',
      transitionDuration: `${DIALOG_IN_MS}ms`,
      transitionTimingFunction: EASE.emphasizedDecelerate,
    },
    out: {
      transform: 'translateY(100%)',
      transitionDuration: `${FULL_SCREEN_OUT_MS}ms`,
      transitionTimingFunction: EASE.emphasizedAccelerate,
    },
    transitionProperty: 'transform',
  },
  duration: DIALOG_IN_MS,
  exitDuration: FULL_SCREEN_OUT_MS,
};

// A sheet slides from its edge (no fade, as Compose's): in on the default spatial spring, which carries it a little
// past its place (the sheet's own solid shadow fills the gap — Sheets.module.css, NavDrawer.module.css), out on the fast
// effects spring
const sheet = (hidden: string): TransitionOverride => ({
  transition: {
    in: {
      transform: 'none',
      transitionDuration: time('default-spatial'),
      transitionTimingFunction: curve('default-spatial'),
    },
    out: {
      transform: hidden,
      transitionDuration: time('fast-effects'),
      transitionTimingFunction: curve('fast-effects'),
    },
    transitionProperty: 'transform',
  },
  duration: SPRING['default-spatial'].duration,
  exitDuration: SPRING['fast-effects'].duration,
});

/** Sheets and the modal drawer, by the edge they come from (Compose's ModalBottomSheet and ModalNavigationDrawer). */
export const SHEET_MOTION = {
  bottom: sheet('translateY(100%)'),
  end: sheet('translateX(100%)'),
  start: sheet('translateX(-100%)'),
} as const;

/** A sheet's or drawer's scrim fades on the default effects spring (Compose's ModalBottomSheet), in and out. */
export const SCRIM_MOTION: TransitionOverride = {
  duration: SPRING['default-effects'].duration,
  exitDuration: SPRING['default-effects'].duration,
  timingFunction: curve('default-effects'),
};

/** What opens in place (Mantine's Collapse: a sidebar parent's pages) grows on the fast spatial spring (Compose's
 *  expandVertically in M3 Expressive). */
export const EXPAND_MOTION = {
  transitionDuration: SPRING['fast-spatial'].duration,
  transitionTimingFunction: curve('fast-spatial'),
} as const;
