import { useScreen } from '@/hooks/useScreen';
import { fireEvent, render, screen, userEvent, waitFor } from '@/test';

import { BottomSheet } from './BottomSheet';

vi.mock('@/hooks/useScreen', () => ({ useScreen: vi.fn() }));

beforeEach(() => vi.mocked(useScreen).mockReturnValue({ isMobile: true, isTablet: false }));

const sheet = () => document.querySelector<HTMLElement>('[data-sheet]')!;
// A finger or the mouse is the primary pointer; jsdom's PointerEvent defaults isPrimary to false
const swipe = (from: number, to: number) => {
  const top = screen.getByRole('heading', { name: 'Share' }).parentElement!;
  fireEvent.pointerDown(top, { clientY: from, pointerId: 1, isPrimary: true });
  fireEvent.pointerMove(top, { clientY: to, pointerId: 1, isPrimary: true });
  fireEvent.pointerUp(top, { clientY: to, pointerId: 1, isPrimary: true });
};

// LM3 §20 — expandTo: M3's partially expanded sheet growing to a share of the screen
describe('BottomSheet expandTo', () => {
  it('expands from its handle to 90% of the screen by default, and collapses from it', async () => {
    render(
      <BottomSheet opened onClose={() => {}} title="Share" expandTo>
        Copy link
      </BottomSheet>,
    );

    const handle = screen.getByRole('button', { name: 'Expand the sheet' });
    expect(handle).toHaveAttribute('aria-expanded', 'false');
    expect(sheet()).toHaveAttribute('data-expandable');
    await userEvent.click(handle);
    expect(handle).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() => expect(sheet().style.height).toBe('90dvh'));
    await userEvent.click(handle);
    expect(handle).toHaveAttribute('aria-expanded', 'false');
  });

  it('takes the share it is given; at 100% it has no corners', async () => {
    render(
      <BottomSheet opened onClose={() => {}} title="Share" expandTo={100}>
        Copy link
      </BottomSheet>,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Expand the sheet' }));
    await waitFor(() => expect(sheet().style.height).toBe('100dvh'));
    expect(sheet()).toHaveAttribute('data-full');
  });

  it('expands when swiped up, collapses when swiped down, and closes only from its first height', () => {
    const onClose = vi.fn();
    render(
      <BottomSheet opened onClose={onClose} title="Share" expandTo>
        Copy link
      </BottomSheet>,
    );
    const handle = screen.getByRole('button', { name: 'Expand the sheet' });

    swipe(500, 400);
    expect(handle).toHaveAttribute('aria-expanded', 'true');
    swipe(200, 300);
    expect(handle).toHaveAttribute('aria-expanded', 'false');
    expect(onClose).not.toHaveBeenCalled();
    swipe(300, 500);
    expect(onClose).toHaveBeenCalledOnce();
  });
});
