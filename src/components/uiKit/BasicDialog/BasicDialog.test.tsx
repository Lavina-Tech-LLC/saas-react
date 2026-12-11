import { Button, TextInput } from '@mantine/core';

import { DeleteIcon } from '@/components/uiKit/Icon';
import { render, screen, userEvent, waitFor, within } from '@/test';

import { BasicDialog } from './BasicDialog';

type BasicDialogProps = Parameters<typeof BasicDialog>[0];

// The dismissive action outlined first, the confirming one filled last (LM3 §20)
const actions = (
  <>
    <Button variant="default">Cancel</Button>
    <Button>Save</Button>
  </>
);

const dialog = (props: Partial<BasicDialogProps> = {}) => (
  <BasicDialog opened onClose={() => {}} title="Rename report" actions={actions} {...props} />
);

// The scrim behind the dialog — it has no role or name to find it by
const scrim = () => document.querySelector<HTMLElement>('.mantine-Modal-overlay')!;

describe('BasicDialog', () => {
  it('is a dialog named by its title, its text and field above the actions', () => {
    render(
      dialog({
        description: 'The new name shows in every export.',
        children: <TextInput label="Name" defaultValue="Q3 sales" />,
      }),
    );

    const dialogEl = screen.getByRole('dialog', { name: 'Rename report' });
    expect(within(dialogEl).getByRole('textbox', { name: 'Name' })).toHaveValue('Q3 sales');
    expect(within(dialogEl).getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
    expect(within(dialogEl).getByRole('button', { name: 'Save' })).toBeInTheDocument();
    // Read top to bottom: the title, the text, the field, then the actions
    expect(dialogEl).toHaveTextContent(/Rename report.*The new name shows in every export\..*Name.*Cancel.*Save/);
  });

  // The tile is decoration: the title alone names the dialog
  it('shows an icon as a tile in its color before the title, only when given one', () => {
    const { rerender } = render(dialog({ title: 'Delete draft?', icon: DeleteIcon, iconColor: 'red' }));
    expect(screen.getByRole('dialog', { name: 'Delete draft?' })).toBeInTheDocument();
    const heading = screen.getByRole('heading', { name: 'Delete draft?' });
    const tile = heading.querySelector<HTMLElement>('.mantine-ThemeIcon-root')!;

    expect(tile).toHaveAttribute('aria-hidden', 'true');
    expect(tile.style.getPropertyValue('--ti-bg')).toBe('var(--mantine-color-red-light)');
    // The title's text follows the tile
    const title = within(heading).getByText('Delete draft?');
    expect(tile.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    rerender(dialog({ title: 'Delete draft?' }));
    expect(screen.getByRole('heading', { name: 'Delete draft?' }).querySelector('.mantine-ThemeIcon-root')).toBeNull();
  });

  it('closes from its labeled ✕, Esc and the scrim, and says when it has finished closing', async () => {
    const onClose = vi.fn();
    const onExitTransitionEnd = vi.fn();
    const { rerender } = render(dialog({ onClose, onExitTransitionEnd }));

    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    await userEvent.keyboard('{Escape}');
    await userEvent.click(scrim());
    expect(onClose).toHaveBeenCalledTimes(3);
    expect(onExitTransitionEnd).not.toHaveBeenCalled();

    // The page closes it; a form can reset once it is gone
    rerender(dialog({ opened: false, onClose, onExitTransitionEnd }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await waitFor(() => expect(onExitTransitionEnd).toHaveBeenCalledOnce());
  });

  it('cannot be closed while busy: the ✕ is off, and Esc and the scrim do nothing', async () => {
    const onClose = vi.fn();
    render(dialog({ onClose, busy: true }));

    const close = screen.getByRole('button', { name: 'Close' });
    expect(close).toBeDisabled();
    await userEvent.click(close);
    await userEvent.keyboard('{Escape}');
    await userEvent.click(scrim());

    expect(onClose).not.toHaveBeenCalled();
    expect(screen.getByRole('dialog', { name: 'Rename report' })).toBeInTheDocument();
  });
});
