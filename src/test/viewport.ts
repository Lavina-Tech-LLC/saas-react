// The window's width for the app's media queries (useScreen): the mock answers min-width and max-width, in em or px.
// The setup's mock matches nothing — the desktop layout; resetViewport brings it back.
const desktop = () => vi.mocked(window.matchMedia).getMockImplementation()!;
let saved: ReturnType<typeof desktop> | null = null;

/** Lays the app out as on a window `width` px wide (390 a phone, 800 a tablet); call resetViewport after the test. */
export function setViewport(width: number) {
  saved ??= desktop();
  const base = saved;
  vi.mocked(window.matchMedia).mockImplementation((query: string) => {
    const toPx = (match: RegExpMatchArray) => Number(match[1]) * (match[2] === 'em' ? 16 : 1);
    const min = query.match(/min-width:\s*([\d.]+)(em|px)/);
    const max = query.match(/max-width:\s*([\d.]+)(em|px)/);
    const matches = Boolean(min || max) && (!min || width >= toPx(min)) && (!max || width <= toPx(max));
    return { ...base(query), matches };
  });
}

export function resetViewport() {
  if (saved) vi.mocked(window.matchMedia).mockImplementation(saved);
  saved = null;
}
