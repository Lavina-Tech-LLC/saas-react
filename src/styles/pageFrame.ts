// LM3 §7, §11, §12 — the page frame's sizes: PageLayout's header and footer, the shell's navigation (so their bars line
// up) and the kit parts that sit in the page (MediaGrid's date scrubber). Kept out of PageLayout, so a kit folder never
// imports PageLayout for a size.

/** The page header: expanded at the top of the page, compact once scrolled — M3 Expressive's small app bar, 64dp — then
 *  level with the sidebar's logo row. */
export const HEADER_MAX = 72;
export const HEADER_MIN = 64;

/** Phones: the M3 small top app bar — one 64dp row (☰ or ←, the title, the actions). */
export const MOBILE_HEADER = 64;

/** The header's height at `progress` (0 expanded, 1 compact); the phones' app bar keeps its one row. */
export const headerHeight = (progress: number, isMobile: boolean) =>
  isMobile ? MOBILE_HEADER : HEADER_MAX - progress * (HEADER_MAX - HEADER_MIN);

/** Breathing room between the expanded header (title, subtitle) and the page's first row. */
export const CONTENT_GAP = 8;

/** The page footer (pagination, save bar) — level with the sidebar's profile row. */
export const FOOTER_HEIGHT = 55;

/** The profile avatar in the sidebar's profile row and at the bottom of the rail. */
export const PROFILE_AVATAR = 36;

/** The phone FAB (PageFab): 56px (M3) with a 16px margin — the content reserves both above the footer. */
export const FAB_SIZE = 56;
export const FAB_MARGIN = 16;

/** The phones' navigation bar (NavigationBar): M3 Expressive's flexible bar, 64px, plus the device's safe-area inset
 *  under it. */
export const NAV_BAR_HEIGHT = 64;

/** The page's scroll area: the router resets it on a new page and restores it on Back (app/router.tsx). */
export const PAGE_SCROLL_ID = 'page';
export const PAGE_SCROLL_SELECTOR = `[data-scroll-restoration-id="${PAGE_SCROLL_ID}"]`;

/** Where snackbars appear (LM3 §23): bottom center, above a phone's navigation bar (app/providers.tsx). */
export const NOTIFICATIONS_POSITION = 'bottom-center' as const;
