import i18n from '@/lib/i18n';
import { act, render, screen, userEvent } from '@/test';

import { RelativeTime } from './RelativeTime';

const now = new Date('2026-10-09T15:00:00');

beforeEach(() => vi.useFakeTimers({ now, toFake: ['Date'] }));
afterEach(async () => {
  vi.useRealTimers();
  await act(() => i18n.changeLanguage('en'));
});

describe('RelativeTime', () => {
  it('says how long ago, as a <time> with the exact moment', () => {
    render(<RelativeTime value="2026-10-07T12:00:00" />);
    const time = screen.getByText('2 days ago');
    expect(time.tagName).toBe('TIME');
    expect(time).toHaveAttribute('datetime', '2026-10-07T12:00:00');
  });

  it('shows the exact date and time on hover, in the UI language like the text', async () => {
    await act(() => i18n.changeLanguage('ru'));
    render(<RelativeTime value="2026-10-07T14:30:00" />);

    await userEvent.hover(screen.getByText('2 дня назад'));
    expect(await screen.findByText(/^7 окт\. 2026, 14:30$/)).toBeInTheDocument();
  });
});
