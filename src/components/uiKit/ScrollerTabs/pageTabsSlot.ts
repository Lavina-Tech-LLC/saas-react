import { createContext, use } from 'react';

/**
 * LM3 §26 — the page's tab row, right under the header, its line edge to edge as the header's hairline (Gmail's and
 * Drive's tabs). A page's own tabs deep in its content (a form's, `ScrollerTabs pageTabs`) put their tab list there and
 * keep their panels in place. PageLayout provides it; undefined outside a page (the tabs stay where they are); null
 * while the row isn't there yet (a loading page).
 */
export const PageTabsSlotContext = createContext<HTMLElement | null | undefined>(undefined);

export const usePageTabsSlot = () => use(PageTabsSlotContext);
