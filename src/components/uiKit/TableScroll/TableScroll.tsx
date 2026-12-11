import { Flex, Table, type TableScrollContainerProps } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { useTranslation } from 'react-i18next';

import { LoadingBar } from '@/components/uiKit/LoadingBar';
import { usePagePanel, useTableFooter } from '@/components/uiKit/PageLayout';
import { useScreen } from '@/hooks/useScreen';
import { FILL_SCROLL_AREA, MOUSE_QUERY, TABLE_SCROLL_AREA, TOUCH_SCROLL_AREA } from '@/styles/tableScrollArea';

import classes from './TableScroll.module.css';
import { useFillHeight } from './useFillHeight';
import { useHeadLine } from './useHeadLine';
import { useStickyHead } from './useStickyHead';
import { useVerticalWheelPassThrough } from './useVerticalWheelPassThrough';

interface TableScrollProps extends Omit<TableScrollContainerProps, 'scrollAreaProps' | 'type'> {
  /** New rows are on the way (a refetch after a filter, search, sort or page change): the rows dim under a thin bar. */
  loading?: boolean;
  /** The scroll region's name for screen readers; default "Table content". */
  label?: string;
  /** The page's main table: in the shell's panel (tablets and desktop) it fills the page down to its footer and
   *  scrolls its rows itself under its header, with thin scrollbars shown on hover (Google Drive's lists). */
  fill?: boolean;
}

// LM3 §14 — `Table.ScrollContainer` plus what needs script: a named scroll region keyboard users can focus,
// mostly-vertical wheel gestures over it scroll the page instead of stopping on the table, and a header row that
// stays in view while the rows scroll under the page header (useStickyHead). On phones the page's footer (pagination,
// Load more) sits under the rows, in the table's own card (pageTableFooter).
export function TableScroll({ loading = false, label, fill = false, children, ...props }: TableScrollProps) {
  const { t } = useTranslation();
  const { isMobile } = useScreen();
  const panel = usePagePanel(isMobile);
  const filling = fill && Boolean(panel);
  const viewportRef = useVerticalWheelPassThrough<HTMLDivElement>();
  // A table that fills the page scrolls its own rows: CSS sticky holds its header, not the page-scroll shift
  const frameRef = useStickyHead<HTMLDivElement>(!filling);
  const height = useFillHeight(frameRef, filling);
  useHeadLine(frameRef, filling);
  const footer = useTableFooter();
  // Its sideways bar only under a mouse: a touch screen swipes the rows and shows none
  const mouse = useMediaQuery(MOUSE_QUERY, true, { getInitialValueInEffect: false });
  return (
    <div
      ref={frameRef}
      className={classes.frame}
      data-fill={filling || undefined}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
    >
      {loading && <LoadingBar />}
      <Table.ScrollContainer
        {...props}
        scrollAreaProps={{
          ...(filling ? { ...FILL_SCROLL_AREA, h: height } : mouse ? TABLE_SCROLL_AREA : TOUCH_SCROLL_AREA),
          viewportRef,
          viewportProps: { role: 'region', 'aria-label': label ?? t('common.tableContent'), tabIndex: 0 },
        }}
      >
        {children}
      </Table.ScrollContainer>
      {footer && (
        <Flex
          className={classes.footer}
          // Not a <footer>: the page's footer landmark stays the fixed bar (the selection bar's)
          data-page-table-footer
          gap="md"
          align="center"
          justify="space-between"
          wrap="nowrap"
        >
          {footer}
        </Flex>
      )}
    </div>
  );
}
