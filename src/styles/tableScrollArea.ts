import type { ScrollAreaProps } from '@mantine/core';

// A table's sideways scrollbar (LM3 §14), thick enough to grab with a mouse; 'present' reserves its room only while it
// shows. Never vertical: the page is the one scroller. TableScroll passes these again with its own viewport props,
// which replace the theme's object as a whole.
export const TABLE_SCROLL_AREA = {
  type: 'auto',
  scrollbars: 'x',
  scrollbarSize: 12,
  offsetScrollbars: 'present',
} as const satisfies ScrollAreaProps;

/** Where a pointer can drag a scrollbar (a mouse that hovers). */
export const MOUSE_QUERY = '(hover: hover) and (pointer: fine)';

/** A table's sideways scroll on a touch screen: swiped, with no bar, as Google's apps scroll a list sideways on a phone
 *  and as the website kit's table does. */
export const TOUCH_SCROLL_AREA = { ...TABLE_SCROLL_AREA, type: 'never' } as const satisfies ScrollAreaProps;

/** The page's main table in the shell's panel (TableScroll `fill`): it scrolls both ways in its own box, with the thin
 *  scrollbars the sidebar has, shown on hover and laid over its bottom and end edges. */
export const FILL_SCROLL_AREA = {
  type: 'hover',
  scrollbars: 'xy',
  scrollbarSize: 11,
  offsetScrollbars: false,
} as const satisfies ScrollAreaProps;
