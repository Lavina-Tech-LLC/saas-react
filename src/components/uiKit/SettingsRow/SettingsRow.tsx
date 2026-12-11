import { ThemeIcon, type MantineColor } from '@mantine/core';
import { useId, type ReactNode } from 'react';

import { ChevronRightIcon, type IconComponent } from '@/components/uiKit/Icon';
import { ListItem } from '@/components/uiKit/List';

import classes from './SettingsRow.module.css';

/** The row's label and description ids, for a Switch in `action`. */
export interface SettingsRowAria {
  'aria-labelledby': string;
  'aria-describedby'?: string;
}

interface SettingsRowProps {
  /** Leading icon in a tonal circle — one tone for a group (the primary), red for a danger row. */
  icon: IconComponent;
  /** Icon tint, only where a row means something else than its group (LM3 §13); danger rows are always red. */
  color?: MantineColor;
  label: string;
  /** The setting's current value: the row's second line, under the label (M3's supporting text). */
  value?: ReactNode;
  /** What the setting is for, as the second line of a row without a value (a switch, a page to open). */
  description?: ReactNode;
  /** The whole row is the button that edits the setting (opens its sheet or dialog), with a chevron at its end. */
  onClick?: () => void;
  /**
   * A control at the row's end instead — a Switch, a menu, an icon button (copy). As a function it gets the row's label
   * and description ids, so a Switch is named and described by them: `action={(aria) => <Switch {...aria} />}`.
   */
  action?: ReactNode | ((aria: SettingsRowAria) => ReactNode);
  /** Can't be changed now: the row fades (its `value` or `description` says why). */
  disabled?: boolean;
  /** Destructive row: red label and icon. */
  danger?: boolean;
}

// LM3 §13 — one setting in a SettingsGroup as an M3 list row (Android Settings): the icon, the setting's name over its
// current value, and the row itself as the way to change it (a chevron), or a switch / button at its end
export function SettingsRow({
  icon: Icon,
  color,
  label,
  value,
  description,
  onClick,
  action,
  disabled,
  danger,
}: SettingsRowProps) {
  const id = useId();
  const second = value ?? description;
  const aria: SettingsRowAria = {
    'aria-labelledby': `${id}-label`,
    'aria-describedby': second !== undefined ? `${id}-description` : undefined,
  };

  return (
    <ListItem
      leading={
        <ThemeIcon variant="light" color={danger ? 'red' : color}>
          <Icon />
        </ThemeIcon>
      }
      leadingType="avatar"
      color={danger ? 'red' : undefined}
      headline={<span id={aria['aria-labelledby']}>{label}</span>}
      supportingText={
        second !== undefined && (
          <span id={aria['aria-describedby']} className={classes.value}>
            {second}
          </span>
        )
      }
      trailing={
        action
          ? typeof action === 'function'
            ? action(aria)
            : action
          : onClick && <ChevronRightIcon className={classes.chevron} aria-hidden />
      }
      onClick={action ? undefined : onClick}
      disabled={disabled}
      wrapText
    />
  );
}
