import { useVirtualizer } from '@tanstack/react-virtual';
import { useState } from 'react';

interface VirtualRowsOptions {
  count: number;
  /** The rows' scroll box. */
  scrollElement: HTMLElement | null;
  /** A row's size before it is measured. */
  estimate: (index: number) => number;
  /** A stable key per row (an option's value), so a row keeps its measured size as the list changes. */
  getKey: (index: number) => string;
  /** The scroll box's height until it is measured, so the first rows draw on the first frame. */
  initialHeight: number;
}

/**
 * Windowed rows for a long list (TanStack Virtual): only the rows in view are in the page. Rows keep their full,
 * wrapped text and are measured, but only by the resize observer, a frame later and a batch at a time — never inside
 * React's commit (a row's mount measuring itself and re-rendering, row after row, overflows React's update limit). A
 * size of 0 (the list hidden while it fades) keeps the last one; rows not yet measured take the measured average. The
 * virtualizer writes positions and the list's height straight to the page (directDomUpdates): give the inner box
 * `ref={setContainer}`, each of `rows` a `ref={measureRow}` and `data-index={row.index}`, and style rows
 * `position: absolute; left: 0` (the virtualizer sets `top`).
 */
export function useVirtualRows({ count, scrollElement, estimate, getKey, initialHeight }: VirtualRowsOptions) {
  // The measured rows' running average, the guess for the rest: one mutable object for the list's life (only the
  // virtualizer's callbacks read it, never the render)
  const [measured] = useState(() => ({ total: 0, count: 0 }));
  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Virtual hands back functions the React Compiler can't memoize, so it leaves this hook as it is
  const virtualizer = useVirtualizer({
    count,
    getScrollElement: () => scrollElement,
    estimateSize: (index) => (measured.count ? measured.total / measured.count : estimate(index)),
    measureElement: (element, entry, instance) => {
      const known = instance.measurementsCache[instance.indexFromElement(element)]?.size ?? 0;
      const height = entry?.borderBoxSize?.[0]?.blockSize;
      // From the row's mount (no entry), or hidden (0): the size already known, so nothing changes
      if (!height) return known;
      measured.total += height;
      measured.count += 1;
      return Math.round(height);
    },
    getItemKey: getKey,
    overscan: 8,
    initialRect: { width: 0, height: initialHeight },
    directDomUpdates: true,
    // Rows placed with `top`, not a transform: no compositor layer per row (inside a sliding sheet, layered rows can
    // paint their text late)
    directDomUpdatesMode: 'position',
    // Measurements wait for the next frame, so the browser never reports a ResizeObserver loop
    useAnimationFrameWithResizeObserver: true,
  });
  return {
    /** The rows to draw now: `index`, `key`. */
    rows: virtualizer.getVirtualItems(),
    /** For the inner box holding the rows. */
    setContainer: virtualizer.containerRef,
    /** For each row's element. */
    measureRow: virtualizer.measureElement,
  };
}
