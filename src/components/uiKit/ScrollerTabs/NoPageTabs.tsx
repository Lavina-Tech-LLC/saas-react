import type { ReactNode } from 'react';

import { PageTabsSlotContext } from './pageTabsSlot';

/** A dialog or sheet over the page: tabs inside it keep their list in place, never in the page's row behind it. */
export function NoPageTabs({ children }: { children: ReactNode }) {
  return <PageTabsSlotContext value={undefined}>{children}</PageTabsSlotContext>;
}
