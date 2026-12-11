import { render, screen } from '@/test';

import { createIcon } from './createIcon';
import { AddIcon, FavoriteIcon } from './icons';

// Every source file of the app, as text: the guard below reads their imports
const SOURCES = import.meta.glob<string>('/src/**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true });

describe('Icon (Material Symbols Rounded)', () => {
  it('draws the symbol on Google’s grid at its size, in the text color, hidden from screen readers', () => {
    const { container } = render(<AddIcon size={20} />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('viewBox', '0 -960 960 960');
    expect(svg).toHaveAttribute('width', '20');
    expect(svg).toHaveAttribute('fill', 'currentColor');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('data-symbol', 'add');
    expect(svg).toHaveClass('m3-symbol');
  });

  it('holds both forms and marks the filled one when asked', () => {
    const { container } = render(<FavoriteIcon filled />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('data-filled', 'true');
    const [outline, fill] = svg.querySelectorAll('path');
    expect(outline).toHaveAttribute('data-form', 'outline');
    expect(fill).toHaveAttribute('data-form', 'fill');
    expect(outline.getAttribute('d')).not.toBe(fill.getAttribute('d'));
  });

  it('is an image with a name when given a label, and keeps the class it is given', () => {
    const Sample = createIcon('sample', 'M0 0', 'M1 1');
    render(<Sample aria-label="Sample" className="own" />);
    const svg = screen.getByRole('img', { name: 'Sample' });
    expect(svg).not.toHaveAttribute('aria-hidden');
    expect(svg).toHaveClass('m3-symbol', 'own');
  });

  // LM3 §9: the kit's icons are Material Symbols; only the fixture the three apps share keeps lucide-react
  it('is the only icon set the LM3 app imports', () => {
    const lucide = Object.entries(SOURCES)
      .filter(([file, source]) => file !== '/src/test/navFixture.ts' && /from 'lucide-react'/.test(source))
      .map(([file]) => file);
    expect(lucide).toEqual([]);
  });
});
