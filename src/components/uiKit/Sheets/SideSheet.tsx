import { ActionIcon, Drawer, Group, Text, Tooltip, type DrawerProps } from '@mantine/core';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { DialogScroll, OwnScroll } from '@/components/uiKit/AppModal';
import { ArrowBackIcon } from '@/components/uiKit/Icon';
import { NoPageTabs } from '@/components/uiKit/ScrollerTabs';
import { SHEET_MOTION } from '@/styles/overlayMotion';

import classes from './Sheets.module.css';
import { StandardSideSheet, type StandardSideSheetProps } from './StandardSideSheet';

interface ModalSideSheetProps extends Omit<DrawerProps, 'position' | 'title' | 'size'> {
  title: string;
  /** Back arrow before the title — for a sheet that opened from another sheet. */
  onBack?: () => void;
  /** Action bar pinned to the bottom, start-aligned (M3): the main action first, then Cancel outlined (variant="default"). */
  actions?: ReactNode;
  /** Its width — 400 (M3) by default, never more than the window less 56px. */
  width?: number;
}

// A column of the header, the scroller and the action bar. The look — the surface, the title, the ✕ — is the theme's
// Drawer (themeOverlays.ts); M3's modal side sheet has its 16px corners only on the edge facing the page, none on the
// screen's. It slides in from the end edge on the default spatial spring, which carries it a little past its place: a
// solid shadow of its own color past its outer edge fills the gap (over M3's level 1 shadow), as Compose stretches its
// sheets.
const LAYOUT = {
  content: {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    boxShadow: '48px 0 0 var(--m3-surface-container-low), var(--mantine-shadow-xs)',
  },
  header: { flexShrink: 0 },
  body: { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', padding: 0 },
} as const;

/** `modal` is true by default: over the page, on the scrim; `false` gives M3's standard side sheet (StandardSideSheet). */
export type SideSheetProps = (ModalSideSheetProps & { modal?: true }) | (StandardSideSheetProps & { modal: false });

/**
 * LM3 §20 — M3 side sheet: content read beside the page, such as a record's details while the list stays in view.
 * Modal by default (over the page, on the scrim); `modal={false}` is the standard one, beside the content in the page's
 * flow, as the website kit's `SideSheet`. Never a form: one or two fields go in a BasicDialog, more in an AppModal.
 */
export function SideSheet({ modal = true, ...props }: SideSheetProps) {
  return modal ? (
    <ModalSideSheet {...(props as ModalSideSheetProps)} />
  ) : (
    <StandardSideSheet {...(props as StandardSideSheetProps)} />
  );
}

// Drawer props come last, so a caller can still replace `styles`.
function ModalSideSheet({
  title,
  onBack,
  actions,
  width = 400,
  closeButtonProps,
  children,
  ...props
}: ModalSideSheetProps) {
  const { t } = useTranslation();
  return (
    <Drawer
      position="right"
      // Never wider than the window less 56px: on phones the scrim beside it stays in view to press and the sheet keeps
      // its open edge (as the website kit's SideSheet)
      size={`min(${width}px, calc(100vw - 56px))`}
      transitionProps={SHEET_MOTION.end}
      // Mantine gives the ✕ no name
      closeButtonProps={{ 'aria-label': t('common.close'), ...closeButtonProps }}
      title={
        <Group gap="xs" wrap="nowrap">
          {onBack && (
            <Tooltip label={t('common.back')}>
              <ActionIcon variant="standard" aria-label={t('common.back')} onClick={onBack}>
                <ArrowBackIcon size={20} />
              </ActionIcon>
            </Tooltip>
          )}
          <Text inherit truncate>
            {title}
          </Text>
        </Group>
      }
      styles={LAYOUT}
      // The body lays out its own scroller (DialogScroll) above the action bar
      scrollAreaComponent={OwnScroll}
      {...props}
    >
      <DialogScroll className={classes.body} noLineBelow>
        <NoPageTabs>{children}</NoPageTabs>
      </DialogScroll>
      {actions && (
        <Group gap="xs" className={classes.actions}>
          {actions}
        </Group>
      )}
    </Drawer>
  );
}
