import { ThemeIcon, type MantineColor, type MantineSize } from '@mantine/core';
import type { CSSProperties, ReactNode, Ref } from 'react';

import { type IconComponent } from '@/components/uiKit/Icon';
import { List, ListItem } from '@/components/uiKit/List';
import { useBelow } from '@/hooks/useScreen';

import classes from './SegmentedList.module.css';

interface SegmentedListProps {
  'aria-label'?: string;
  /** SegmentedListItem rows, or ListItem rows for the rest of a row's slots (an overline, trailing text, a checkbox,
   *  `onPress`). */
  children: ReactNode;
  /** With `style` and `ref`, where useRowDrag's `listProps` go (a list to reorder). */
  className?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLUListElement>;
  /** The rows' size; by default md (M3's touch rows) below sm and the compact sm from sm up. */
  size?: MantineSize;
}

interface SegmentedListItemProps {
  title: ReactNode;
  description?: ReactNode;
  /** ThemeIcon or Avatar */
  leading?: ReactNode;
  /** Chevron, Switch, Badge or meta text */
  trailing?: ReactNode;
  /** Makes the whole row a button: hover state, keyboard focus */
  onClick?: () => void;
  /** Tonal surface for the chosen row of a single-choice list */
  selected?: boolean;
}

// LM3 §13 — M3 Expressive's segmented list: every row its own tile, 2px apart, the group's ends rounded
// (SegmentedList.module.css). For settings and short groups of separate items; a long list of one kind (people, files,
// results) keeps List's standard rows.
// M3's 56/72px touch rows on phones and tablets; from sm (a desktop admin) the compact 48/64px rows with 14px text.
export function SegmentedList({ children, className, size, ...props }: SegmentedListProps) {
  const touch = useBelow('sm');
  return (
    <List
      // Its own tiles, not List's grouped container
      grouped={false}
      className={[classes.group, className].filter(Boolean).join(' ')}
      size={size ?? (touch ? 'md' : 'sm')}
      {...props}
    >
      {children}
    </List>
  );
}

export function SegmentedListItem({
  title,
  description,
  leading,
  trailing,
  onClick,
  selected,
}: SegmentedListItemProps) {
  return (
    <ListItem
      headline={title}
      supportingText={description}
      leading={leading}
      trailing={trailing}
      onClick={onClick}
      selected={selected}
    />
  );
}

interface SegmentedListIconProps {
  icon: IconComponent;
  color?: MantineColor;
}

/** A row's leading tonal circle, sized by the row's own avatar slot (32px compact, 40px on touch rows). */
export function SegmentedListIcon({ icon: Icon, color }: SegmentedListIconProps) {
  return (
    <ThemeIcon variant="light" color={color} size="var(--li-avatar)" className={classes.icon} aria-hidden>
      <Icon className={classes.glyph} />
    </ThemeIcon>
  );
}
