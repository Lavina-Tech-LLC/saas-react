import { useState } from 'react';

import { AppModal } from '@/components/uiKit/AppModal';
import { DescriptionIcon, PhotoLibraryIcon } from '@/components/uiKit/Icon';
import { PageLayout } from '@/components/uiKit/PageLayout';
import { render, screen, userEvent, within } from '@/test';

import { ScrollerTabs } from './ScrollerTabs';

// A tab's name is its label, then its badge. jsdom (27+) doesn't blockify the parts of a flex tab, so it joins them
// without the space a browser reads between them
const tabName = (name: string) => new RegExp(`^${name.replace(' ', '\\s?')}$`);

const TABS = [
  { value: 'details', label: 'Details', icon: DescriptionIcon, children: <p>Details panel</p> },
  {
    value: 'images',
    label: 'Images',
    icon: PhotoLibraryIcon,
    rightSection: <span>3</span>,
    children: <p>Images panel</p>,
  },
];

function Controlled() {
  const [value, setValue] = useState<string | null>('details');
  return <ScrollerTabs aria-label="Sections" tabs={TABS} value={value} onChange={setValue} keepMounted={false} />;
}

describe('ScrollerTabs', () => {
  it('names the tab row and shows only the active panel when panels unmount', async () => {
    render(<Controlled />);
    expect(screen.getByRole('tablist', { name: 'Sections' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Details' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Details panel')).toBeInTheDocument();
    expect(screen.queryByText('Images panel')).not.toBeInTheDocument();

    // The right section is part of the tab's name
    await userEvent.click(screen.getByRole('tab', { name: tabName('Images 3') }));
    expect(screen.getByText('Images panel')).toBeInTheDocument();
    expect(screen.queryByText('Details panel')).not.toBeInTheDocument();
  });

  it("puts a page's own tab list under the page's header, its panels kept in place and named by the tabs", async () => {
    render(
      <PageLayout title="Settings">
        <section aria-label="Form">
          <ScrollerTabs pageTabs aria-label="Sections" tabs={TABS} defaultValue="details" />
        </section>
      </PageLayout>,
    );
    const form = screen.getByRole('region', { name: 'Form' });
    const list = await screen.findByRole('tablist', { name: 'Sections' });
    expect(form).not.toContainElement(list);
    expect(within(form).getByRole('tabpanel')).toHaveTextContent('Details panel');
    expect(screen.getByRole('tab', { name: 'Details' })).toHaveAttribute(
      'aria-controls',
      screen.getByRole('tabpanel').id,
    );

    await userEvent.click(screen.getByRole('tab', { name: tabName('Images 3') }));
    expect(within(form).getByRole('tabpanel', { name: tabName('Images 3') })).toHaveTextContent('Images panel');
  });

  it('shows a left section, such as a logo, before a tab label', () => {
    render(
      <ScrollerTabs
        tabs={[
          { value: 'app', label: 'App', leftSection: <img src="/logo.svg" alt="" data-testid="logo" />, children: 'x' },
        ]}
        value="app"
      />,
    );
    expect(screen.getByRole('tab', { name: 'App' })).toContainElement(screen.getByTestId('logo'));
  });

  it('draws no panels for tabs that only switch the view below', () => {
    render(<ScrollerTabs tabs={TABS.map(({ value, label }) => ({ value, label }))} value="details" />);
    expect(screen.getByRole('tab', { name: 'Details' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.queryByRole('tabpanel')).not.toBeInTheDocument();
  });

  it('scrolls the row, not the page, to a tab the page picks past its end', () => {
    // jsdom lays nothing out: a 200px row, each tab 120px wide, side by side
    const box = (name: 'offsetLeft' | 'offsetWidth' | 'clientWidth', get: (el: HTMLElement) => number) =>
      vi.spyOn(HTMLElement.prototype, name, 'get').mockImplementation(function (this: HTMLElement) {
        return get(this);
      });
    box('offsetWidth', () => 120);
    box('clientWidth', () => 200);
    box('offsetLeft', (el) =>
      el.getAttribute('role') === 'tab' ? [...el.parentElement!.children].indexOf(el) * 120 : 0,
    );
    const { rerender } = render(<ScrollerTabs tabs={TABS} value="details" />);
    const row = document.querySelector<HTMLElement>('.mantine-Scroller-container')!;
    expect(row.scrollLeft).toBe(0);

    rerender(<ScrollerTabs tabs={TABS} value="images" />);
    // The second tab ends at 240: the row moves by 40 so its end shows
    expect(row.scrollLeft).toBe(40);
    vi.restoreAllMocks();
  });

  it('keeps the chosen tab in view when the router puts the row back after the navigation', async () => {
    const box = (name: 'offsetLeft' | 'offsetWidth' | 'clientWidth', get: (el: HTMLElement) => number) =>
      vi.spyOn(HTMLElement.prototype, name, 'get').mockImplementation(function (this: HTMLElement) {
        return get(this);
      });
    box('offsetWidth', () => 120);
    box('clientWidth', () => 200);
    box('offsetLeft', (el) =>
      el.getAttribute('role') === 'tab' ? [...el.parentElement!.children].indexOf(el) * 120 : 0,
    );
    const { rerender } = render(<ScrollerTabs tabs={TABS} value="details" />);
    const row = document.querySelector<HTMLElement>('.mantine-Scroller-container')!;

    rerender(<ScrollerTabs tabs={TABS} value="images" />);
    // TanStack Router's scroll restoration, after the render: the row where the last location had it
    row.scrollLeft = 0;
    await new Promise((resolve) => requestAnimationFrame(resolve));

    expect(row.scrollLeft).toBe(40);
    vi.restoreAllMocks();
  });

  it('shows a count after the label, read with the name, filled on the chosen tab', async () => {
    const views = [
      { value: 'all', label: 'All', count: 1240 },
      { value: 'mine', label: 'My tasks', count: 0 },
    ];
    render(<ScrollerTabs aria-label="Views" tabs={views} defaultValue="all" />);
    const all = screen.getByRole('tab', { name: 'All, 1,240' });
    const mine = screen.getByRole('tab', { name: 'My tasks, 0' });
    expect(all.querySelector('.mantine-Badge-root')).toHaveAttribute('data-variant', 'filled');
    expect(mine.querySelector('.mantine-Badge-root')).toHaveAttribute('data-variant', 'outline');
    await userEvent.click(mine);
    expect(mine.querySelector('.mantine-Badge-root')).toHaveAttribute('data-variant', 'filled');
    expect(all.querySelector('.mantine-Badge-root')).toHaveAttribute('data-variant', 'outline');
  });

  // A dialog over the page keeps its own tabs: their list never moves to the page's row behind it
  it('keeps the tab list in place inside a dialog', async () => {
    render(
      <PageLayout title="Settings">
        <AppModal opened onClose={() => {}} title="Edit">
          <ScrollerTabs pageTabs aria-label="Sections" tabs={TABS} defaultValue="details" />
        </AppModal>
      </PageLayout>,
    );
    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByRole('tablist', { name: 'Sections' })).toBeInTheDocument();
  });
});
