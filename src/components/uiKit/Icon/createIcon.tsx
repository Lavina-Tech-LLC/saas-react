import type { ComponentType, SVGProps } from 'react';

/** An icon's props: an SVG's, its size in px (24 by default) and `filled` for its filled form. */
export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref' | 'fill'> {
  size?: number | string;
  /** The filled form — a favorite, a toggle that is on. A selected nav destination and a pressed toggle fill on their
   *  own (globals.css "Icons"). */
  filled?: boolean;
}

/** Any icon the kit takes in a prop (a nav item's, an action's): one of the kit's Material Symbols, or another set's
 *  component with the same props. */
export type IconComponent = ComponentType<IconProps>;

/**
 * LM3 §9 — a Material Symbols Rounded icon (weight 400) as an inline SVG on Google's 960 grid, in the text color: both
 * its forms, the outline shown and the filled one when `filled` or its control is selected (globals.css "Icons").
 * Hidden from screen readers unless it has an `aria-label`. icons.ts makes one per symbol the kit uses.
 */
export function createIcon(name: string, outline: string, fill: string): IconComponent {
  function MaterialSymbol({ size = 24, filled, className, ...props }: IconProps) {
    const named = props['aria-label'] !== undefined || props['aria-labelledby'] !== undefined;
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 -960 960 960"
        width={size}
        height={size}
        fill="currentColor"
        focusable="false"
        aria-hidden={named ? undefined : true}
        role={named ? 'img' : undefined}
        {...props}
        className={className ? `m3-symbol ${className}` : 'm3-symbol'}
        data-symbol={name}
        data-filled={filled || undefined}
      >
        <path d={outline} data-form="outline" />
        <path d={fill} data-form="fill" />
      </svg>
    );
  }
  MaterialSymbol.displayName = `Symbol(${name})`;
  return MaterialSymbol;
}
