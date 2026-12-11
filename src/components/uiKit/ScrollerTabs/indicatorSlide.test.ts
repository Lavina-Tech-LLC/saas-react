import { indicatorBox, slideKeyframes } from './indicatorSlide';

// LM3 §26 — the tab indicator's geometry, as selection.css draws it, and its slide between tabs (Compose's TabRow)
describe('tab indicator', () => {
  it('sits under the content, at least 24px wide, centered on the tab', () => {
    expect(indicatorBox({ left: 100, width: 120 }, 16)).toEqual({ left: 116, width: 88 });
    // An icon-only tab: 24px, centered
    expect(indicatorBox({ left: 0, width: 48 }, 16)).toEqual({ left: 12, width: 24 });
  });

  it('starts at the old place and width, then ends at its own', () => {
    const from = { left: 16, width: 40 };
    const to = { left: 120, width: 80 };
    expect(slideKeyframes(from, to)).toEqual([
      { translate: '-104.00px 0', width: '40px' },
      { translate: '0 0', width: '80px' },
    ]);
    // Right to left the indicator keeps its end edge: the shift is the ends' distance
    expect(slideKeyframes(from, to, true)[0].translate).toBe('-144.00px 0');
  });
});
