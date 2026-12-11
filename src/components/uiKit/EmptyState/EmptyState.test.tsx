import { Button } from '@mantine/core';

import { CloudOffIcon, InboxIcon, SearchOffIcon } from '@/components/uiKit/Icon';
import { render, screen, userEvent } from '@/test';

import { EmptyState } from './EmptyState';

// The tonal tile behind the icon — decoration, with no role or name to find it by
const tileIn = (container: HTMLElement) => container.querySelector<HTMLElement>('.mantine-ThemeIcon-root')!;

describe('EmptyState', () => {
  it('says why the list is empty with one line of guidance, and shows no button without a next step', () => {
    render(
      <EmptyState
        icon={SearchOffIcon}
        title="No orders match these filters"
        description="Try fewer filters or other dates."
      />,
    );

    expect(screen.getByText('No orders match these filters')).toBeInTheDocument();
    expect(screen.getByText('Try fewer filters or other dates.')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('offers its one next step and runs it', async () => {
    const onClear = vi.fn();
    render(
      <EmptyState
        icon={SearchOffIcon}
        title="No orders match these filters"
        description="Try fewer filters or other dates."
        action={
          <Button variant="default" onClick={onClear}>
            Clear filters
          </Button>
        }
      />,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(onClear).toHaveBeenCalledOnce();
  });

  // LM3 §24: the primary tone when there is nothing yet or no results, red when the list failed to load
  it('draws its icon on a tonal tile, red for a failed load', () => {
    const { container, rerender } = render(
      <EmptyState icon={InboxIcon} title="No orders yet" description="Orders show up here once customers buy." />,
    );
    expect(tileIn(container).style.getPropertyValue('--ti-bg')).toBe('var(--mantine-color-brand-light)');

    rerender(
      <EmptyState
        icon={CloudOffIcon}
        color="red"
        title="Couldn’t load the orders"
        description="Check your connection and try again."
      />,
    );
    expect(tileIn(container).style.getPropertyValue('--ti-bg')).toBe('var(--mantine-color-red-light)');
  });
});
