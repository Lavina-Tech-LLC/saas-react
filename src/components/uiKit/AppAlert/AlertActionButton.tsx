import { Button, type MantineColor, type MantineSize } from '@mantine/core';
import type { CSSProperties } from 'react';

import type { AlertAction } from './severity';

// LM3 §24 — the action of an AppAlert or AnnouncementBar, in the severity's color: an AppAlert's a compact light button
// (`light`: a soft tint of the color under its ink), so its one action reads as a button, not as more of its text; the
// AnnouncementBar's M3's XSmall text button (`size="xs"`: 32px, 12px sides)
interface AlertActionButtonProps {
  action: AlertAction;
  color: MantineColor;
  size?: MantineSize | 'compact-sm';
  variant?: 'subtle' | 'light';
  className?: string;
}

// Mantine's light tint is the alert box's own fill, so on it the button vanished: the tint is the severity's ink at 15%
// (22% under the pointer), as the website kit's Alert action
const lightTint = (color: MantineColor) =>
  ({
    '--button-bg': `color-mix(in srgb, var(--mantine-color-${color}-light-color) 15%, transparent)`,
    '--button-hover': `color-mix(in srgb, var(--mantine-color-${color}-light-color) 22%, transparent)`,
  }) as CSSProperties;

export function AlertActionButton({
  action,
  color,
  size = 'compact-sm',
  variant = 'subtle',
  className,
}: AlertActionButtonProps) {
  const Icon = action.icon;
  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      color={color}
      fw={600}
      leftSection={Icon ? <Icon size={16} /> : undefined}
      onClick={action.onClick}
      style={{ flexShrink: 0, ...(variant === 'light' ? lightTint(color) : undefined) }}
    >
      {action.label}
    </Button>
  );
}
