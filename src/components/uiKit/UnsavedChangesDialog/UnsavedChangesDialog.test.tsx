import { render, screen, userEvent, waitFor, within } from '@/test';

import { UnsavedChangesDialog } from './UnsavedChangesDialog';

type UnsavedChangesDialogProps = Parameters<typeof UnsavedChangesDialog>[0];

const setup = (props: Partial<UnsavedChangesDialogProps> = {}) => {
  const handlers = { onStay: vi.fn(), onLeave: vi.fn() };
  render(<UnsavedChangesDialog opened {...handlers} {...props} />);
  return handlers;
};

// The scrim behind the dialog — it has no role or name to find it by
const scrim = () => document.querySelector<HTMLElement>('.mantine-Modal-overlay')!;

describe('UnsavedChangesDialog', () => {
  it('asks in plain words whether to leave and lose the changes', () => {
    setup();

    const dialog = screen.getByRole('dialog', { name: 'Leave without saving?' });
    expect(dialog).toHaveTextContent('Your changes will be lost if you leave this page.');
  });

  it('says what exactly gets lost when the page tells it', () => {
    setup({ title: 'Discard this order?', description: 'The 3 items you added will be lost.' });

    const dialog = screen.getByRole('dialog', { name: 'Discard this order?' });
    expect(dialog).toHaveTextContent('The 3 items you added will be lost.');
    expect(dialog).not.toHaveTextContent('Your changes will be lost if you leave this page.');
  });

  // LM3 §20: Stay first — the safe choice, where the focus starts — and Leave last, filled red
  it('starts on Stay, with Leave after it in red', async () => {
    setup();
    const dialog = screen.getByRole('dialog', { name: 'Leave without saving?' });
    const [stay, leave] = within(dialog).getAllByRole('button', { name: /^(Stay|Leave)$/ });

    expect(stay).toHaveAccessibleName('Stay');
    expect(leave).toHaveAccessibleName('Leave');
    expect(leave).toHaveStyle({ '--button-bg': 'var(--mantine-color-red-filled)' });
    await waitFor(() => expect(stay).toHaveFocus());
  });

  it('stays on Stay, the ✕, Esc and the scrim — only Leave leaves', async () => {
    const { onStay, onLeave } = setup();

    await userEvent.click(screen.getByRole('button', { name: 'Stay' }));
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    await userEvent.keyboard('{Escape}');
    await userEvent.click(scrim());
    expect(onStay).toHaveBeenCalledTimes(4);
    expect(onLeave).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('button', { name: 'Leave' }));
    expect(onLeave).toHaveBeenCalledOnce();
    expect(onStay).toHaveBeenCalledTimes(4);
  });
});
