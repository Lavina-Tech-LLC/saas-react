import { useEffect, useRef } from 'react';

/** The nearest ancestor that scrolls vertically — the page's scroll area viewport, or a dialog's. */
function pageScroller(frame: HTMLElement): HTMLElement | null {
  for (let node = frame.parentElement; node; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node);
    if (overflowY === 'auto' || overflowY === 'scroll') return node;
  }
  return null;
}

// The page scroller's scroll timeline, named on it so the header cells deeper down (past the sideways scroller) find it
const TIMELINE = '--lm3-table-head';

// A scroll-driven animation moves the header in the frame the page scrolls in; a scroll handler moves it a frame
// late, so it trailed the rows with a gap under the page header while scrolling
const scrollTimelines = () => typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline', 'scroll()');

/**
 * LM3 §14 — keeps a table's header row in view while its rows scroll under the page header. CSS sticky can't do it:
 * the table's sideways scroller is the header's nearest scroll box, and it never scrolls vertically. So the header
 * cells move down: to just under the page header (PageLayout's floating `header`, or the scroller's top edge), never
 * past the table's last row. Where the browser has scroll timelines the move is an animation on the page scroller's
 * timeline (`--thead-start`, `--thead-travel`: where it starts and how far it goes, set again only when sizes
 * change), so it keeps up with the scroll; elsewhere a scroll handler sets `--thead-shift`. Off (`enabled` false) for
 * a table that scrolls its own rows (TableScroll `fill`): CSS sticky holds its header there.
 */
export function useStickyHead<T extends HTMLElement>(enabled = true) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const frame = ref.current;
    if (!frame || !enabled) return;
    // Looked up on use: on mount the table may not sit in the page's scroll area yet
    let scroller: HTMLElement | null = null;
    let pageHeader: Element | null = null;
    let frameId = 0;
    const timeline = scrollTimelines();
    const resize = new ResizeObserver(() => schedule());
    const update = () => {
      frameId = 0;
      if (!scroller?.isConnected) scroller = pageScroller(frame);
      const table = frame.querySelector('table');
      const head = table?.tHead;
      if (!scroller || !table || !head) return;
      // PageLayout's header floats over its scroll area, a sibling of the scroll area's root; it shrinks as the page
      // scrolls, so its size is watched too
      const header =
        scroller.closest('.mantine-ScrollArea-root')?.parentElement?.querySelector(':scope > header') ?? null;
      if (header !== pageHeader) {
        if (pageHeader) resize.unobserve(pageHeader);
        if (header) resize.observe(header);
        pageHeader = header;
      }
      const top = pageHeader ? pageHeader.getBoundingClientRect().bottom : scroller.getBoundingClientRect().top;
      const box = table.getBoundingClientRect();
      const travel = Math.max(0, box.height - head.offsetHeight);
      const shift = Math.max(0, Math.min(top - box.top, travel));
      if (timeline) {
        // The scroll offset at which the header reaches the page header's edge: the same all through a scroll
        if (scroller.style.getPropertyValue('scroll-timeline-name') !== TIMELINE)
          scroller.style.setProperty('scroll-timeline', `${TIMELINE} y`);
        const start = `${Math.round(box.top - top + scroller.scrollTop)}px`;
        if (table.style.getPropertyValue('--thead-start') !== start) table.style.setProperty('--thead-start', start);
        if (table.style.getPropertyValue('--thead-travel') !== `${travel}px`)
          table.style.setProperty('--thead-travel', `${travel}px`);
        table.setAttribute('data-head-timeline', '');
      } else table.style.setProperty('--thead-shift', `${shift}px`);
      table.toggleAttribute('data-head-stuck', shift > 0);
    };
    const schedule = () => {
      if (!frameId) frameId = requestAnimationFrame(update);
    };
    schedule();
    // Scroll events don't bubble; the document sees every scroller's in the capture phase
    document.addEventListener('scroll', schedule, { capture: true, passive: true });
    resize.observe(frame);
    return () => {
      cancelAnimationFrame(frameId);
      document.removeEventListener('scroll', schedule, { capture: true });
      resize.disconnect();
      const table = frame.querySelector('table');
      for (const name of ['--thead-shift', '--thead-start', '--thead-travel']) table?.style.removeProperty(name);
      table?.removeAttribute('data-head-stuck');
      table?.removeAttribute('data-head-timeline');
    };
  }, [enabled]);
  return ref;
}
