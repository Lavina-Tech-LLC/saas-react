import { Group, Modal, Stack, Text, ThemeIcon, type MantineColor } from '@mantine/core';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import classes from '@/components/uiKit/AppModal/AppModal.module.css';
import { type IconComponent } from '@/components/uiKit/Icon';

interface BasicDialogProps {
  opened: boolean;
  onClose: () => void;
  title: string;
  /** A tonal tile in `iconColor` before the title (e.g. a trash can on a delete). */
  icon?: IconComponent;
  /** The tile's color (e.g. red on a delete); the primary color by default. */
  iconColor?: MantineColor;
  description?: ReactNode;
  /** Extra content between the text and the actions: one or two fields or selects, a choice list. */
  children?: ReactNode;
  /** The dismissive button outlined (`variant="default"`) first, the confirming one filled last (red when destructive). */
  actions: ReactNode;
  /** A request is running: Esc, the scrim and the ✕ stop closing the dialog (disable its buttons too). */
  busy?: boolean;
  /** After the close animation (a form can keep its last values until then). */
  onExitTransitionEnd?: () => void;
}

// LM3 §20 — a dialog for a short decision or a one- or two-field form (a name, a pick); it stays small and centered
// on phones. Longer forms and content go in AppModal.
export function BasicDialog({
  opened,
  onClose,
  title,
  icon: Icon,
  iconColor,
  description,
  children,
  actions,
  busy,
  onExitTransitionEnd,
}: BasicDialogProps) {
  const { t } = useTranslation();
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      onExitTransitionEnd={onExitTransitionEnd}
      size="md"
      closeOnEscape={!busy}
      closeOnClickOutside={!busy}
      // Mantine gives the ✕ no name
      closeButtonProps={{ 'aria-label': t('common.close'), disabled: busy }}
      // The title names the dialog (aria-labelledby); the tile is decoration
      title={
        Icon ? (
          <Group component="span" gap="sm" wrap="nowrap">
            <ThemeIcon component="span" variant="tile" color={iconColor} size={30} aria-hidden>
              <Icon size={18} />
            </ThemeIcon>
            <span>{title}</span>
          </Group>
        ) : (
          title
        )
      }
    >
      <Stack gap="md">
        {description && (
          <Text fz="sm" c="dimmed" style={{ overflowWrap: 'anywhere' }}>
            {description}
          </Text>
        )}
        {children}
        <Group justify="flex-end" gap="xs" pt="xs" className={classes.actions}>
          {actions}
        </Group>
      </Stack>
    </Modal>
  );
}
