import type { PointerEvent } from 'react';

import { renderHook } from '@/test';

import { useLongPress } from './useLongPress';

const press = (pointerType: string, x = 0, y = 0) =>
  ({ pointerType, clientX: x, clientY: y }) as unknown as PointerEvent<HTMLElement>;

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe('useLongPress', () => {
  it('fires with the pressed target once a finger rests, then swallows the click it ends with', () => {
    const onLongPress = vi.fn();
    const { result } = renderHook(() => useLongPress(onLongPress, () => 'row-1'));

    result.current.handlers.onPointerDown(press('touch'));
    vi.advanceTimersByTime(450);

    expect(onLongPress).toHaveBeenCalledWith('row-1');
    expect(result.current.consumeClick()).toBe(true);
    expect(result.current.consumeClick()).toBe(false);
  });

  it('lets a finger that moves scroll instead', () => {
    const onLongPress = vi.fn();
    const { result } = renderHook(() => useLongPress(onLongPress, () => 'row-1'));

    result.current.handlers.onPointerDown(press('touch'));
    result.current.handlers.onPointerMove(press('touch', 0, 20));
    vi.advanceTimersByTime(1000);

    expect(onLongPress).not.toHaveBeenCalled();
  });

  it('leaves the mouse to hover and right click', () => {
    const onLongPress = vi.fn();
    const { result } = renderHook(() => useLongPress(onLongPress, () => 'row-1'));

    result.current.handlers.onPointerDown(press('mouse'));
    vi.advanceTimersByTime(1000);

    expect(onLongPress).not.toHaveBeenCalled();
  });

  it('never fires once the row is gone', () => {
    const onLongPress = vi.fn();
    const { result, unmount } = renderHook(() => useLongPress(onLongPress, () => 'row-1'));

    result.current.handlers.onPointerDown(press('touch'));
    unmount();
    vi.advanceTimersByTime(1000);

    expect(onLongPress).not.toHaveBeenCalled();
  });
});
