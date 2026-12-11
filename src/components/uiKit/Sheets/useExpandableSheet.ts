import { useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type TransitionEvent } from 'react';

const DISTANCE = 56; // px — M3's positional threshold: a shorter drag settles back unless it is a flick
const FLICK_SPEED = 0.5; // px/ms
const CLICK_SLOP = 5; // px — a drag longer than this is not a tap, so the click it ends in is dropped
const CLOSE_SHARE = 0.3; // of the sheet's height, dragged down from its first height, closes it

interface DragStart {
  at: number;
  time: number;
  height: number;
  pointer: number;
}

/**
 * LM3 §20 — a bottom sheet that expands (BottomSheet `expandTo`), as M3's sheet goes from partially expanded to
 * expanded: it opens at its content's height (half the screen at most) and grows to `expandTo`% of the screen's height.
 * Dragging its top up grows it with the finger, and dragging it down shrinks it back; dragging it down from its first
 * height closes it. A drag that goes past M3's 56px, or is flicked, settles in the next height; a shorter one settles
 * back. The handle expands or collapses it when pressed (a tap, Enter or Space). Spread `handlers` on the drag area,
 * `setSheet` (its ref) and `style` on the sheet; `reset` once it has closed.
 */
export function useExpandableSheet(onClose: () => void, expandTo: number) {
  // The sheet, measured where a drag or a press starts (a callback ref: the hook's result is read while rendering)
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  const [expanded, setExpanded] = useState(false);
  // The sheet's height while it isn't dragged: its content's (null), or a set one it moves to on the spring
  const [height, setHeight] = useState<string | null>(null);
  // The drag under way: how far the pointer has gone (down positive), the sheet's height when it started and its first
  // height, which an expanded sheet shrinks to before it moves down
  const [drag, setDrag] = useState<{ moved: number; height: number; collapsed: number } | null>(null);
  const start = useRef<DragStart | null>(null);
  const collapsed = useRef(0);
  const suppressClick = useRef(false);
  const full = `${expandTo}dvh`;

  const reset = () => {
    start.current = null;
    setDrag(null);
    setExpanded(false);
    setHeight(null);
  };

  // From its content's height, which can't be animated: first its height in px, then the screen share
  const expand = (from: number) => {
    collapsed.current = expanded ? collapsed.current : from;
    setExpanded(true);
    setHeight(`${from}px`);
    requestAnimationFrame(() => requestAnimationFrame(() => setHeight(full)));
  };
  // Back to its first height; its content's height again once there (onTransitionEnd)
  const collapse = () => {
    setExpanded(false);
    // Without motion there is no transition to end
    setHeight(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? null : `${collapsed.current}px`);
  };
  const toggle = () => (expanded ? collapse() : expand(node?.offsetHeight ?? 0));

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (e.isPrimary === false || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const sheetHeight = node?.offsetHeight ?? 0;
    if (!expanded) collapsed.current = sheetHeight;
    start.current = { at: e.clientY, time: e.timeStamp, height: sheetHeight, pointer: e.pointerId };
    suppressClick.current = false;
    setDrag({ moved: 0, height: sheetHeight, collapsed: collapsed.current });
    // Capture on the element pressed, not the drag area, so a tap on a button inside still reaches it
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const from = start.current;
    if (from?.pointer === e.pointerId) setDrag((d) => d && { ...d, moved: e.clientY - from.at });
  };

  const onPointerUp = (e: PointerEvent<HTMLElement>) => {
    const from = start.current;
    if (!from || from.pointer !== e.pointerId) return;
    const moved = e.clientY - from.at;
    const speed = moved / Math.max(1, e.timeStamp - from.time);
    const flicked = Math.abs(speed) > FLICK_SPEED;
    suppressClick.current = Math.abs(moved) > CLICK_SLOP;
    start.current = null;
    setDrag(null);
    if (expanded) {
      if (moved > DISTANCE || (moved > 0 && flicked)) collapse();
      else setHeight(full);
    } else if (moved < -DISTANCE || (moved < 0 && flicked)) {
      expand(Math.min(window.innerHeight * (expandTo / 100), from.height - moved));
    } else if (moved > Math.max(DISTANCE, from.height * CLOSE_SHARE) || (moved > 0 && flicked)) onClose();
    else setHeight(null);
  };

  const onPointerCancel = () => {
    suppressClick.current = true;
    start.current = null;
    setDrag(null);
  };

  const onClickCapture = (e: MouseEvent<HTMLElement>) => {
    if (!suppressClick.current) return;
    e.preventDefault();
    e.stopPropagation();
    suppressClick.current = false;
  };

  // While dragged the sheet follows the finger: up, it grows up to its expanded height; down, an expanded sheet
  // shrinks to its first height and then moves down, a first-height one moves down
  let style: CSSProperties = height ? { height, maxHeight: 'none' } : {};
  if (drag) {
    const { moved, height: from } = drag;
    const top = window.innerHeight * (expandTo / 100);
    if (moved < 0 && !expanded) style = { height: Math.min(top, from - moved), maxHeight: 'none' };
    else if (moved > 0 && expanded) {
      const shrink = Math.min(moved, Math.max(0, from - drag.collapsed));
      style = { height: from - shrink, maxHeight: 'none', transform: `translateY(${moved - shrink}px)` };
    } else if (moved > 0) style = { ...style, transform: `translateY(${moved}px)` };
  }

  return {
    setSheet: setNode,
    expanded,
    // The whole screen: no corners
    full: expanded && expandTo >= 100,
    dragging: drag !== null,
    style,
    toggle,
    reset,
    onTransitionEnd: (e: TransitionEvent<HTMLDivElement>) => {
      if (e.propertyName === 'height' && !expanded && height) setHeight(null);
    },
    handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onClickCapture },
  };
}
