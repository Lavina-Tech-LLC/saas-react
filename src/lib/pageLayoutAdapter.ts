import type { ReactNode } from 'react';

/** The shell's panel, as PageLayout's `PagePanel`: the SDK never has one. */
interface PagePanel {
  end?: ReactNode;
  menu?: boolean;
  banner?: ReactNode;
}

/**
 * The kit's `@/components/uiKit/PageLayout` (the build and the tests alias that folder to this file): the two hooks
 * its table parts read (TableAction, TableScroll), not the whole page frame they come from. The SDK's screens never
 * sit in an app's page (they open in their own dialog), so there is no page panel and no page footer to take. These
 * are the answers PageLayout's own hooks give outside a page.
 */
export const usePagePanel: (isMobile: boolean) => PagePanel | null = () => null;

export const useTableFooter = (): ReactNode => null;
