import { Badge, Scroller, Tabs, VisuallyHidden, type TabsProps } from '@mantine/core';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';

import { ChevronLeftIcon, ChevronRightIcon, type IconComponent } from '@/components/uiKit/Icon';

import { useIndicatorSlide } from './indicatorSlide';
import { usePageTabsSlot } from './pageTabsSlot';

export interface ScrollerTab {
  value: string;
  label: ReactNode;
  icon?: IconComponent;
  /** Before the label instead of an icon — a brand logo (an 18px image). */
  leftSection?: ReactNode;
  /** How many items the tab holds — a list page's views (All 6 · My tasks 0): a small badge after the label, filled on
   *  the chosen tab, and read with the name ("All, 6"). */
  count?: number;
  /** After the label — a status dot (a count goes in `count`). */
  rightSection?: ReactNode;
  /** The tab's panel. Left out when the tabs switch what one view below shows (a gallery's sections): no panels. */
  children?: ReactNode;
}

interface ScrollerTabsProps extends Omit<TabsProps, 'children'> {
  tabs: ScrollerTab[];
  /** Names the tab row for screen readers. */
  'aria-label'?: string;
  /** The page's own tabs: the tab list goes under the page's header (PageLayout's tab row), the panels stay here. */
  pageTabs?: boolean;
  /**
   * M3's secondary tabs (SecondaryNavigationTabTokens), for the parts of one area under its primary tabs: the tabs share
   * the row, the chosen label in on-surface over a 2px indicator the tab's whole width (selection.css).
   */
  secondary?: boolean;
}

// M3's 24dp tab icon (PrimaryNavigationTabTokens.IconSize), 8px before its label
const TAB_ICON_SIZE = 24;

// The row's scroll arrows (selection.css): Material Symbols' chevrons at M3's 24px in Mantine's 32px controls, with no
// gradient of their own — the row's content fades out under them instead, on whatever surface it sits
const SCROLL_ICON_SIZE = 24;

// Brings the chosen tab into the row's view, scrolling the row alone (scrollIntoView would move the page too)
function revealTab(list: HTMLElement | null) {
  const tab = list?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
  const row = tab?.closest<HTMLElement>('.mantine-Scroller-container');
  if (!tab || !row) return;
  const start = tab.offsetLeft - row.scrollLeft;
  const end = start + tab.offsetWidth;
  if (start < 0) row.scrollLeft += start;
  else if (end > row.clientWidth) row.scrollLeft += end - row.clientWidth;
}

// LM3 §26 — a tab bar that scrolls sideways when it doesn't fit; the chosen tab is always in view (M3), also when the
// page picks it (a link to a tab far along), and its indicator slides over from the tab before. Under a mouse an arrow
// shows at each end that has more tabs past it (a mouse can't swipe), as Google's web apps draw an overflowing row; touch
// screens swipe and show none. Value, onChange and keepMounted are Mantine's.
export function ScrollerTabs({
  tabs,
  'aria-label': ariaLabel,
  onChange,
  pageTabs,
  secondary = false,
  ...props
}: ScrollerTabsProps) {
  const { t, i18n } = useTranslation();
  // Outside a page (undefined) the list stays here; while the page's row isn't there yet (null) it waits
  const pageSlot = usePageTabsSlot();
  const slot = pageTabs ? pageSlot : undefined;
  const numbers = new Intl.NumberFormat(i18n.resolvedLanguage);
  const listRef = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState(props.defaultValue ?? null);
  const active = props.value !== undefined ? props.value : picked;
  const ownId = useId();
  const tabsId = props.id ?? ownId;
  // Split from its panels, the list's root can't see which are there, so the tabs name them (as Mantine does: a panel
  // that is there — all of them, or only the chosen one's when the others unmount)
  const panelControls = (value: string) =>
    props.keepMounted !== false || value === active ? { 'aria-controls': `${tabsId}-panel-${value}` } : {};
  // Also once the list reaches the page's row; and again in the next frame, before it is painted: tabs kept in the URL
  // navigate, and the router's scroll restoration then puts every element the last page scrolled back where it was
  // (TanStack Router's scrollRestoration carries their positions over to the new location), so a row that scrolled to
  // its first or last tabs jumped back and hid the one just chosen
  useEffect(() => {
    revealTab(listRef.current);
    const frame = requestAnimationFrame(() => revealTab(listRef.current));
    return () => cancelAnimationFrame(frame);
  }, [active, slot]);
  useIndicatorSlide(listRef, active);
  const list = (
    <Tabs.List key="list" ref={listRef} aria-label={ariaLabel}>
      <Scroller
        controlSize={32}
        edgeGradientColor="transparent"
        startControlIcon={<ChevronLeftIcon size={SCROLL_ICON_SIZE} aria-hidden />}
        endControlIcon={<ChevronRightIcon size={SCROLL_ICON_SIZE} aria-hidden />}
        startControlProps={{ 'aria-label': t('common.scrollStart') }}
        endControlProps={{ 'aria-label': t('common.scrollEnd') }}
      >
        {tabs.map(({ value, label, icon: Icon, leftSection, count, rightSection, children }) => (
          <Tabs.Tab
            key={value}
            value={value}
            {...(slot !== undefined && children !== undefined && panelControls(value))}
            leftSection={Icon ? <Icon size={TAB_ICON_SIZE} aria-hidden /> : leftSection}
            rightSection={
              count === undefined ? (
                rightSection
              ) : (
                // The comma keeps the name and the number apart when it is read ("All, 6", not "All6")
                <>
                  <VisuallyHidden>, </VisuallyHidden>
                  <Badge
                    size="sm"
                    variant={value === active ? 'filled' : 'outline'}
                    color={value === active ? undefined : 'gray'}
                  >
                    {numbers.format(count)}
                  </Badge>
                </>
              )
            }
          >
            {label}
          </Tabs.Tab>
        ))}
      </Scroller>
    </Tabs.List>
  );
  const panels = tabs.map(
    ({ value, children }) =>
      children !== undefined && (
        // Under the page's row the page's own gap leads the panel
        <Tabs.Panel key={value} value={value} pt={slot === undefined ? 'lg' : 0}>
          {children}
        </Tabs.Panel>
      ),
  );
  // Under the page's header the list has a Tabs root of its own (Mantine's tab styles come from the root); the two
  // roots share the id, so each tab still names its panel, and the value
  const root = (children: ReactNode) => (
    <Tabs
      {...props}
      mod={{ secondary }}
      id={tabsId}
      value={active}
      onChange={(value) => {
        setPicked(value);
        onChange?.(value);
      }}
    >
      {children}
    </Tabs>
  );
  if (slot === undefined) return root([list, panels]);
  return (
    <>
      {slot && createPortal(root(list), slot)}
      {/* Tabs that only switch what the page shows have no panels to keep here */}
      {tabs.some(({ children }) => children !== undefined) && root(panels)}
    </>
  );
}
