import { Button } from '@mantine/core';
import { useState } from 'react';

import { useScreen } from '@/hooks/useScreen';
import { fireEvent, render, screen, userEvent } from '@/test';

import { BottomSheet } from './BottomSheet';
import { SideSheet } from './SideSheet';

vi.mock('@/hooks/useScreen', () => ({ useScreen: vi.fn() }));

const onScreen = (kind: 'phone' | 'tablet' | 'desktop') =>
  vi.mocked(useScreen).mockReturnValue({ isMobile: kind === 'phone', isTablet: kind === 'tablet' });

// A sheet on phones and tablets (the tests' default here); the modal on desktop
beforeEach(() => onScreen('tablet'));

describe('BottomSheet', () => {
  it('is the modal on desktop, its actions in the footer and no drag handle', async () => {
    onScreen('desktop');
    const onClose = vi.fn();
    render(
      <BottomSheet opened onClose={onClose} title="Location name" actions={<Button>Save</Button>}>
        The name field
      </BottomSheet>,
    );

    const dialog = screen.getByRole('dialog', { name: 'Location name' });
    expect(dialog).toHaveTextContent('The name field');
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
    expect(dialog.querySelector('[data-sheet]')).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('stays the sheet on desktop with sheetOnDesktop: the drag handle, no modal', () => {
    onScreen('desktop');
    render(
      <BottomSheet opened onClose={() => {}} title="Share" sheetOnDesktop>
        Copy link
      </BottomSheet>,
    );

    expect(screen.getByRole('dialog', { name: 'Share' }).querySelector('[data-sheet]')).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
  });

  it('shows its title and content and closes from the drag handle', async () => {
    const onClose = vi.fn();
    render(
      <BottomSheet opened onClose={onClose} title="Share">
        Copy link
      </BottomSheet>,
    );

    expect(screen.getByRole('heading', { name: 'Share' })).toBeInTheDocument();
    expect(screen.getByText('Copy link')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('is a dialog named by its title', () => {
    render(
      <BottomSheet opened onClose={() => {}} title="Share">
        Copy link
      </BottomSheet>,
    );

    expect(screen.getByRole('dialog', { name: 'Share' })).toBeInTheDocument();
    // The name comes from a hidden copy of the title — only one heading shows
    expect(screen.getAllByRole('heading', { name: 'Share' })).toHaveLength(1);
  });

  it('closes when its top is swiped down, not when it is pushed up', () => {
    const onClose = vi.fn();
    render(
      <BottomSheet opened onClose={onClose} title="Share">
        Copy link
      </BottomSheet>,
    );
    const top = screen.getByRole('heading', { name: 'Share' }).parentElement!;
    // A finger or the mouse is the primary pointer; jsdom's PointerEvent defaults isPrimary to false

    fireEvent.pointerDown(top, { clientY: 300, pointerId: 1, isPrimary: true });
    fireEvent.pointerMove(top, { clientY: 200, pointerId: 1, isPrimary: true });
    fireEvent.pointerUp(top, { clientY: 200, pointerId: 1, isPrimary: true });
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.pointerDown(top, { clientY: 300, pointerId: 1, isPrimary: true });
    fireEvent.pointerMove(top, { clientY: 500, pointerId: 1, isPrimary: true });
    fireEvent.pointerUp(top, { clientY: 500, pointerId: 1, isPrimary: true });
    expect(onClose).toHaveBeenCalledOnce();
  });
});

describe('SideSheet', () => {
  it('shows the title, the content and the action bar', () => {
    render(
      <SideSheet opened onClose={() => {}} title="Order #1042" actions={<Button>Open order</Button>}>
        Paid on Oct 9
      </SideSheet>,
    );

    expect(screen.getByRole('dialog', { name: 'Order #1042' })).toBeInTheDocument();
    expect(screen.getByText('Paid on Oct 9')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Open order' })).toBeInTheDocument();
  });

  // One source for the look: the theme's Drawer (LM3 §20) — the sheet itself only lays out its column
  it('takes its look from the theme: the primary background (the dialogs’) and M3’s side sheet headline', () => {
    render(<SideSheet opened onClose={() => {}} title="Order #1042" />);

    const content = document.querySelector<HTMLElement>('.mantine-Drawer-content');
    expect(content?.style.getPropertyValue('--fl-bg')).toBe('var(--m3-dialog)');
    const title = document.querySelector<HTMLElement>('.mantine-Drawer-title');
    expect(title?.style.fontSize).toBe('1.375rem');
    expect(title?.style.fontWeight).toBe('400');
    expect(title?.style.color).toBe('var(--m3-on-surface-variant)');
  });

  it('closes from its labeled ✕', async () => {
    const onClose = vi.fn();
    render(<SideSheet opened onClose={onClose} title="Order #1042" />);

    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('shows a back arrow only when onBack is given', async () => {
    const onBack = vi.fn();
    const { rerender } = render(<SideSheet opened onClose={() => {}} title="Details" />);
    expect(screen.queryByRole('button', { name: 'Back' })).not.toBeInTheDocument();

    rerender(<SideSheet opened onClose={() => {}} title="Details" onBack={onBack} />);
    await userEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(onBack).toHaveBeenCalledOnce();
  });
});

describe('SideSheet modal={false}', () => {
  // A page with the sheet's toggle beside it, as a screen wires it
  function Page() {
    const [opened, setOpened] = useState(true);
    return (
      <div style={{ display: 'flex' }}>
        <Button aria-expanded={opened} aria-controls="details" onClick={() => setOpened((open) => !open)}>
          Details
        </Button>
        <SideSheet
          modal={false}
          id="details"
          opened={opened}
          onClose={() => setOpened(false)}
          title="Order #1042"
          actions={<Button>Open order</Button>}
        >
          Paid on Oct 9
        </SideSheet>
      </div>
    );
  }

  it('is a region beside the page, named by its title — no dialog, no scrim', () => {
    render(<Page />);

    const sheet = screen.getByRole('complementary', { name: 'Order #1042' });
    expect(sheet.id).toBe('details');
    expect(sheet).toHaveTextContent('Paid on Oct 9');
    expect(screen.getByRole('button', { name: 'Open order' })).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(sheet.style.getPropertyValue('--sheet-width')).toBe('256px');
  });

  it('hides from its ✕ and gives the focus back to its toggle, which shows it again', async () => {
    render(<Page />);
    const sheet = screen.getByRole('complementary', { name: 'Order #1042' });

    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(sheet).not.toBeVisible();
    expect(sheet).toHaveAttribute('hidden');
    const toggle = screen.getByRole('button', { name: 'Details' });
    expect(toggle).toHaveFocus();
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(toggle);
    expect(sheet).not.toHaveAttribute('hidden');
  });
});
