import { useLayoutEffect, useState, type RefObject } from 'react';

import { PAGE_SCROLL_SELECTOR } from '@/styles/pageFrame';

// Never less than a few rows, however short the window: the page then scrolls to the rest
const MIN_HEIGHT = 240;

/** Nothing shown on the page before the element: it, and every box it sits in up to `top`, comes first (a style tag
 *  Mantine puts before a box doesn't count). */
function leadsPage(element: HTMLElement, top: HTMLElement) {
  for (let node: HTMLElement | null = element; node && node !== top; node = node.parentElement) {
    for (let before = node.previousElementSibling; before; before = before.previousElementSibling) {
      if (before.getClientRects().length) return false;
    }
  }
  return true;
}

/**
 * LM3 §14 — the page's main table in the shell's panel, as Google Drive's lists: the room from the table's top down to
 * the page's footer (or its bottom edge), for the table's own scroll box, which then scrolls the rows under its header.
 * The table's card is pulled down over the content's bottom padding, so the table meets the footer and the page has
 * nothing left to scroll; when nothing comes before it on the page (no filters, no tabs), it is pulled up to the page
 * header's line too, so its header row sits right under the title. Measured again as the window, the page or what sits
 * above the table changes size.
 */
export function useFillHeight(frameRef: RefObject<HTMLElement | null>, enabled: boolean) {
  const [height, setHeight] = useState<number>();
  useLayoutEffect(() => {
    const frame = frameRef.current;
    const viewport = frame?.closest<HTMLElement>(PAGE_SCROLL_SELECTOR);
    if (!enabled || !frame || !viewport) return;
    const card = frame.closest<HTMLElement>('.mantine-Paper-root') ?? frame;
    const container = card.parentElement?.closest<HTMLElement>('.mantine-Container-root');
    const page = viewport.closest('.mantine-ScrollArea-root')?.parentElement;
    // The page header (in PageHeaderSearch's box) comes before the scroll area, so it is the page's first header
    const header = page?.querySelector<HTMLElement>('header');
    const footer = page?.querySelector<HTMLElement>(':scope > footer');
    let frameId = 0;
    const measure = () => {
      frameId = 0;
      card.style.marginBottom = `-${container ? getComputedStyle(container).paddingBottom : '0px'}`;
      card.style.marginTop = '';
      if (header && leadsPage(card, viewport)) {
        // Up to the header's line, or the content pane's top edge when the header is a pane of its own
        const line = Math.max(header.getBoundingClientRect().bottom, viewport.getBoundingClientRect().top);
        card.style.marginTop = `${line - card.getBoundingClientRect().top}px`;
      }
      const box = viewport.getBoundingClientRect();
      // Down to the footer floating over the content, or the content's own bottom edge when the footer is a pane
      const floor = footer?.getClientRects().length ? footer.getBoundingClientRect().top : box.bottom;
      const bottom = Math.min(floor, box.bottom);
      // The table's top in the page's content, wherever the page happens to be scrolled
      const top = frame.getBoundingClientRect().top - box.top + viewport.scrollTop;
      // A pixel short of the edge, so sub-pixel positions never leave the page a pixel to scroll
      const next = Math.max(MIN_HEIGHT, Math.floor(bottom - box.top - top) - 1);
      setHeight((current) => (current === next ? current : next));
    };
    const schedule = () => {
      if (!frameId) frameId = requestAnimationFrame(measure);
    };
    schedule();
    const resize = new ResizeObserver(schedule);
    resize.observe(viewport);
    if (viewport.firstElementChild) resize.observe(viewport.firstElementChild);
    return () => {
      cancelAnimationFrame(frameId);
      resize.disconnect();
      card.style.marginBottom = '';
      card.style.marginTop = '';
    };
  }, [frameRef, enabled]);
  return enabled ? height : undefined;
}
