import { useLayoutEffect, type RefObject } from 'react';

/**
 * LM3 §14 — where a table that fills the page draws its loading bar: on the line under its header row, over the rows it
 * loads, as Google's data tables do (the column names stay readable above it). Sets `--loading-bar-top` on the frame to
 * the header row's height, kept as the header resizes; elsewhere the bar keeps the card's top edge.
 */
export function useHeadLine(frameRef: RefObject<HTMLElement | null>, enabled: boolean) {
  useLayoutEffect(() => {
    const frame = frameRef.current;
    const head = frame?.querySelector('thead');
    if (!enabled || !frame || !head) return;
    const place = () => frame.style.setProperty('--loading-bar-top', `${head.offsetHeight}px`);
    place();
    const resize = new ResizeObserver(place);
    resize.observe(head);
    return () => {
      resize.disconnect();
      frame.style.removeProperty('--loading-bar-top');
    };
  }, [frameRef, enabled]);
}
