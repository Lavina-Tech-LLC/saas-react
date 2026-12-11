import { useLayoutEffect, useRef, type RefObject } from 'react';

import { SPRING } from '@/styles/motion';

interface Box {
  left: number;
  width: number;
}

/** The indicator under a tab, as selection.css draws it: its content's width (at least 24px), centered on the tab. */
export function indicatorBox(tab: Box, padding: number): Box {
  const width = Math.max(tab.width - 2 * padding, 24);
  return { left: tab.left + (tab.width - width) / 2, width };
}

/**
 * The indicator's way from the tab before to its own place, as Compose's TabRow animates its offset and width. It
 * keeps its start edge (its end in RTL) and starts out shifted to the old one, at the old width.
 */
export function slideKeyframes(from: Box, to: Box, rtl = false): Keyframe[] {
  const shift = rtl ? from.left + from.width - (to.left + to.width) : from.left - to.left;
  return [
    { translate: `${shift.toFixed(2)}px 0`, width: `${from.width}px` },
    { translate: '0 0', width: `${to.width}px` },
  ];
}

// A secondary tab's indicator spans the whole tab (selection.css): no padding to take off. A scrollable one's spans the
// content tracks of its grid (its side tracks are its padding, grown to the 90px minimum); another's, the tab less its
// padding
const boxOf = (tab: HTMLElement) => {
  const { left, width } = tab.getBoundingClientRect();
  if (tab.closest('[data-secondary]')) return indicatorBox({ left, width }, 0);
  const style = getComputedStyle(tab);
  const tracks = style.gridTemplateColumns.split(' ').map(parseFloat);
  if (style.display === 'grid' && tracks.length === 5 && tracks.every(Number.isFinite)) {
    return indicatorBox({ left: left + tracks[0], width: tracks[1] + tracks[2] + tracks[3] }, 0);
  }
  return indicatorBox({ left, width }, parseFloat(style.paddingInlineStart) || 0);
};

/**
 * LM3 §26 — a newly chosen tab's indicator (its ::after) slides over from the tab chosen before, resizing on the way,
 * on M3 Expressive's default spatial spring. Not under reduced motion, nor the first time a list shows.
 */
export function useIndicatorSlide(list: RefObject<HTMLElement | null>, active: string | null) {
  const last = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    const tab = list.current?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]') ?? null;
    const before = last.current;
    last.current = tab;
    if (!tab || !before || before === tab || !before.isConnected || typeof tab.animate !== 'function') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const { easing, duration } = SPRING['default-spatial'];
    const rtl = getComputedStyle(tab).direction === 'rtl';
    tab.animate(slideKeyframes(boxOf(before), boxOf(tab), rtl), { duration, easing, pseudoElement: '::after' });
  }, [list, active]);
}
