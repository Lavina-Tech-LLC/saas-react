import { fireEvent, render, screen } from '@/test';

import { useVerticalWheelPassThrough } from './useVerticalWheelPassThrough';

function Scroller() {
  const ref = useVerticalWheelPassThrough<HTMLDivElement>();
  return (
    <div data-testid="page" style={{ overflowY: 'auto' }}>
      <div ref={ref} data-testid="table" style={{ overflowX: 'auto' }} />
    </div>
  );
}

// jsdom has no layout: give the page more content than it shows, and a scrollBy to watch
function setup({ tableScrollsVertically = false } = {}) {
  render(<Scroller />);
  const page = screen.getByTestId('page');
  const table = screen.getByTestId('table');
  Object.defineProperties(page, { scrollHeight: { value: 2000 }, clientHeight: { value: 600 } });
  if (tableScrollsVertically)
    Object.defineProperties(table, { scrollHeight: { value: 900 }, clientHeight: { value: 300 } });
  const scrollBy = vi.fn();
  page.scrollBy = scrollBy;
  return { table, scrollBy };
}

describe('useVerticalWheelPassThrough', () => {
  it('hands a mostly vertical gesture over to the page', () => {
    const { table, scrollBy } = setup();
    const notPrevented = fireEvent.wheel(table, { deltaY: 120, deltaX: 10 });

    expect(notPrevented).toBe(false);
    expect(scrollBy).toHaveBeenCalledWith({ top: 120 });
  });

  it('converts line steps to pixels', () => {
    const { table, scrollBy } = setup();
    fireEvent.wheel(table, { deltaY: 3, deltaMode: WheelEvent.DOM_DELTA_LINE });

    expect(scrollBy).toHaveBeenCalledWith({ top: 48 });
  });

  it('keeps sideways gestures, pinch zoom and a scroller that scrolls vertically itself', () => {
    const { table, scrollBy } = setup();
    expect(fireEvent.wheel(table, { deltaY: 10, deltaX: 80 })).toBe(true);
    expect(fireEvent.wheel(table, { deltaY: 120, ctrlKey: true })).toBe(true);
    expect(scrollBy).not.toHaveBeenCalled();
  });

  it('leaves a scroller with its own vertical overflow alone', () => {
    const { table, scrollBy } = setup({ tableScrollsVertically: true });
    expect(fireEvent.wheel(table, { deltaY: 120 })).toBe(true);
    expect(scrollBy).not.toHaveBeenCalled();
  });
});
