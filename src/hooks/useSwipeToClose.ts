import { useRef, useState, type MouseEvent, type PointerEvent } from 'react';

const MIN_DISTANCE = 80; // px — a shorter drag always springs back unless it is a flick
const FLICK_SPEED = 0.5; // px/ms
const CLICK_SLOP = 5; // px — a drag longer than this is not a tap, so the click it ends in is dropped

/** Which way the surface leaves: a bottom sheet goes down, the navigation drawer goes back to the left. */
export type SwipeDirection = 'down' | 'left';

export interface SwipeToCloseOptions {
  /** The share of the surface's size (height going down, width going left) a drag must pass to close it. */
  threshold?: number;
  direction?: SwipeDirection;
}

interface DragStart {
  at: number;
  time: number;
  size: number;
  pointer: number;
}

/**
 * Swipe-to-close for a surface that slides in — a bottom sheet (`direction: 'down'`, the default) or the navigation
 * drawer (`'left'`): spread `handlers` on the drag area, move the surface by `offset` along its direction and drop the
 * transition while `dragging`. Released past `threshold` of its size (at least 80px) or flicked, it calls `onClose`;
 * otherwise it springs back. The surface is the closest `[data-sheet]`. Call `reset` once it has closed.
 *
 * Only the primary pointer drags (not a second finger or a right click). A drag that springs back swallows the click
 * it ends in, so letting go over a button or a link doesn't press it; a plain tap still reaches it. A cancelled gesture
 * (the browser took the touch over, e.g. to scroll) springs back and never closes.
 */
export function useSwipeToClose(
  onClose: () => void,
  { threshold = 0.3, direction = 'down' }: SwipeToCloseOptions = {},
) {
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const start = useRef<DragStart | null>(null);
  const suppressClick = useRef(false);

  const reset = () => {
    start.current = null;
    setOffset(0);
    setDragging(false);
  };

  // Where the pointer is along the swipe, and how far it has gone the closing way
  const position = (e: PointerEvent<HTMLElement>) => (direction === 'down' ? e.clientY : e.clientX);
  const distance = (e: PointerEvent<HTMLElement>) => {
    const from = start.current?.at ?? position(e);
    return Math.max(0, direction === 'down' ? position(e) - from : from - position(e));
  };

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (e.isPrimary === false || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const sheet = e.currentTarget.closest<HTMLElement>('[data-sheet]');
    const size = (direction === 'down' ? sheet?.offsetHeight : sheet?.offsetWidth) ?? 0;
    start.current = { at: position(e), time: e.timeStamp, size, pointer: e.pointerId };
    suppressClick.current = false;
    // Capture on the element pressed, not the drag area, so a tap on a button inside still reaches it
    (e.target as Element).setPointerCapture?.(e.pointerId);
    setDragging(true);
  };

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (start.current?.pointer === e.pointerId) setOffset(distance(e));
  };

  const onPointerUp = (e: PointerEvent<HTMLElement>) => {
    if (!start.current || start.current.pointer !== e.pointerId) return;
    const moved = distance(e);
    const speed = moved / Math.max(1, e.timeStamp - start.current.time);
    const farEnough = moved > Math.max(MIN_DISTANCE, start.current.size * threshold);
    suppressClick.current = moved > CLICK_SLOP;
    start.current = null;
    setDragging(false);
    if (farEnough || (moved > 0 && speed > FLICK_SPEED)) onClose();
    else setOffset(0);
  };

  const onPointerCancel = () => {
    suppressClick.current = true;
    reset();
  };

  const onClickCapture = (e: MouseEvent<HTMLElement>) => {
    if (!suppressClick.current) return;
    e.preventDefault();
    e.stopPropagation();
    suppressClick.current = false;
  };

  return {
    offset,
    dragging,
    reset,
    handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onClickCapture },
  };
}
