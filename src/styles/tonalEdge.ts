import { rem, type MantineTheme } from '@mantine/core';

/** The tonal edge's color: the tone's own ink, thinned to --m3-tonal-edge (35% light, 18% dark). */
export const tonalEdgeColor = (ink: string) => `color-mix(in srgb, ${ink} var(--m3-tonal-edge), transparent)`;

// A tonal (light) button, badge or alert gets a thin border in its own color, so it reads as one shape on any surface.
// `byDefault` is the variant the component has without a variant prop.
export const tonalEdge =
  (prefix: string, variants: string[], byDefault: string) => (_theme: MantineTheme, props: { variant?: string }) => {
    const edge = tonalEdgeColor(`var(--${prefix}-color)`);
    if (!variants.includes(props.variant ?? byDefault)) return { root: {} };
    // `adaptive` is tonal only in light (filled in dark)
    const color = props.variant === 'adaptive' ? `light-dark(${edge}, transparent)` : edge;
    return { root: { [`--${prefix}-bd`]: `${rem(1)} solid ${color}` } };
  };
