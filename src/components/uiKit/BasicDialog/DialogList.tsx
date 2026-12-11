import { ScrollArea } from '@mantine/core';
import type { ReactNode, Ref } from 'react';

import { HAIRLINE } from '@/styles/lines';

interface DialogListProps {
  /** A kit `List` — its rows run edge to edge here. */
  children: ReactNode;
  /** Past this height the list scrolls inside the dialog; the title and the actions stay. */
  maxHeight?: number;
  /** The scrolling box (the ScrollArea's viewport) — for a long list that windows its rows (useVirtualRows). */
  ref?: Ref<HTMLDivElement>;
}

/**
 * LM3 §20 — the M3 list dialog's list: edge to edge between a hairline under the text and one over the actions, the
 * rows' content on the dialog's 24px inset, scrolling on its own when it is long, with the kit's scrollbar (a
 * ScrollArea, like DialogScroll).
 */
export function DialogList({ children, maxHeight = 280, ref }: DialogListProps) {
  return (
    <ScrollArea.Autosize
      mah={maxHeight}
      type="auto"
      scrollbars="y"
      viewportRef={ref}
      mx="calc(var(--mantine-spacing-lg) * -1)"
      // Its rows take the dialog's inset (List.module.css)
      data-dialog-list
      style={{ borderTop: HAIRLINE, borderBottom: HAIRLINE }}
    >
      {children}
    </ScrollArea.Autosize>
  );
}
