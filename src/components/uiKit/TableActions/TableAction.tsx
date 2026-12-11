import {
  ActionIcon,
  Tooltip,
  useMantineTheme,
  type ActionIconProps,
  type MantineTheme,
  type PolymorphicComponentProps,
} from '@mantine/core';

import { type IconComponent } from '@/components/uiKit/Icon';
import { usePagePanel } from '@/components/uiKit/PageLayout';
import { useScreen } from '@/hooks/useScreen';
import { whiteContrast } from '@/styles/m3/contrast';

export type TableActionProps = PolymorphicComponentProps<
  'button',
  Omit<ActionIconProps, 'size' | 'variant' | 'children'>
> & {
  /** The tooltip, and the accessible name unless `aria-label` says more ("More actions for Order #10001"). */
  label: string;
  icon: IconComponent;
  /** The row's ⋯ menu trigger: the one tonal button among the filled ones. */
  tonal?: boolean;
};

const TOOLTIP_EVENTS = { hover: true, focus: true, touch: false };

/** Space between neighbouring row action buttons — the same in tables, cards and lists. */
export const ACTION_GAP = 6;

// M3 Expressive's extra small icon button (IconButtonXSmallTokens: 32dp, its glyph 20), as the website kit's row actions
const ROW_ACTION_SIZE = 32;

// WCAG's minimum for icons and other graphics
const ICON_CONTRAST = 3;

// A filled action's icon is always white: the action's color at the first shade from 7 that a white icon reads on at
// 3:1, else its deepest — so green, lime and yellow deepen a step instead of turning their icon black (autoContrast)
function whiteIconColor(theme: MantineTheme, color: string) {
  const shades = theme.colors[color];
  if (!shades) return color;
  const index = shades.findIndex((shade, i) => i >= 7 && whiteContrast(shade) >= ICON_CONTRAST);
  return `${color}.${index === -1 ? shades.length - 1 : index}`;
}

// LM3 §14 — one row action: a filled icon button in its action's color, named by aria-label + Tooltip. In the shell's
// panel (Google's layout) it is a plain icon button instead, as Google's tables draw theirs: the icon grey, or in its
// action's own color when it has one (delete red). TableActions lays several out; use it alone for a single action
// outside a table.
export function TableAction({ label, icon: Icon, 'aria-label': ariaLabel, tonal, color, ...props }: TableActionProps) {
  const theme = useMantineTheme();
  const { isMobile } = useScreen();
  const plain = Boolean(usePagePanel(isMobile));
  const filledColor = color && !tonal ? whiteIconColor(theme, color) : color;
  return (
    <Tooltip label={label} events={TOOLTIP_EVENTS}>
      <ActionIcon
        {...props}
        color={plain ? color : filledColor}
        autoContrast={false}
        aria-label={ariaLabel ?? label}
        size={ROW_ACTION_SIZE}
        variant={plain ? 'standard' : tonal ? 'light' : 'filled'}
        data-row-action
      >
        <Icon aria-hidden />
      </ActionIcon>
    </Tooltip>
  );
}
