import { Box, Drawer, Group, Title, UnstyledButton, type DrawerProps } from '@mantine/core';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { AppModal, DialogScroll } from '@/components/uiKit/AppModal';
import { NoPageTabs } from '@/components/uiKit/ScrollerTabs';
import { useScreen } from '@/hooks/useScreen';
import { useSwipeToClose } from '@/hooks/useSwipeToClose';
import { SHEET_MOTION } from '@/styles/overlayMotion';

import classes from './Sheets.module.css';
import { useExpandableSheet } from './useExpandableSheet';

// An expandable sheet's height by default: 90% of the screen, the scrim still showing above it
const EXPAND_TO = 90;

interface BottomSheetProps extends Omit<DrawerProps, 'position' | 'title' | 'size' | 'withCloseButton'> {
  /** Optional heading under the drag handle; it also names the dialog. */
  title?: string;
  /** An action row pinned under the content (the main action filled and last, a dismissive one outlined before it). */
  actions?: ReactNode;
  /** The sheet's width on wide screens, px; M3's 640 by default (phones always get the full width). */
  width?: number;
  /** Stays the bottom sheet on desktop too, where it would be the modal (the kit's own showcase opens it so). */
  sheetOnDesktop?: boolean;
  /**
   * The sheet expands: it opens at its content's height, half the screen at most, and its top dragged up (or its
   * handle pressed) grows it to this share of the screen's height, in % — `true` for 90, 100 for the whole screen.
   */
  expandTo?: number | boolean;
}

// The drawer is a transparent shell (scrim, focus trap, the slide up on M3 Expressive's springs) as tall as the sheet;
// it never scrolls or clips, so the sheet can follow the finger below the screen edge
const SHELL = {
  content: {
    height: 'auto',
    marginInline: 'auto',
    background: 'none',
    boxShadow: 'none',
    overflow: 'visible',
  },
  body: { padding: 0 },
  // The Drawer's own header only holds the title that names the dialog (aria-labelledby); the sheet shows its own
  header: { display: 'none' },
};

/**
 * LM3 §20 — the kit's sheet for content to read and act on: a record's details, a short list of actions (share, open
 * with). Never fields or selects: one or two of those go in BasicDialog, more in AppModal (full screen on phones). The
 * M3 modal bottom sheet on phones and tablets, the modal (AppModal, its actions in the modal's footer) on desktop (md
 * up), unless `sheetOnDesktop` keeps the sheet there too. On a sheet, swipe the top (handle and title) down to close;
 * no ✕ — the handle, the swipe, the scrim and Esc close it. The content scrolls between the top and the actions.
 * With `expandTo` the sheet expands, as M3's goes from partially expanded to expanded (useExpandableSheet): the handle
 * expands and collapses it, the swipe up grows it, the swipe down shrinks it and then closes it.
 */
export function BottomSheet({
  title,
  actions,
  width = 640,
  sheetOnDesktop = false,
  expandTo,
  children,
  onClose,
  onExitTransitionEnd,
  ...props
}: BottomSheetProps) {
  const { t } = useTranslation();
  const swipe = useSwipeToClose(onClose);
  const expandable = expandTo !== undefined && expandTo !== false;
  // The sheet's ref apart: read off the same object, the hook's other values passed for a ref's during render
  const { setSheet, ...sheet } = useExpandableSheet(onClose, expandTo === true || !expandable ? EXPAND_TO : expandTo);
  const { isMobile, isTablet } = useScreen();

  if (!isMobile && !isTablet && !sheetOnDesktop) {
    return (
      <AppModal
        opened={props.opened}
        onClose={onClose}
        onExitTransitionEnd={onExitTransitionEnd}
        title={title ?? ''}
        size={width <= 480 ? 'md' : 'lg'}
        footer={actions}
      >
        {children}
      </AppModal>
    );
  }

  const heading = title && (
    <Title order={2} className={classes.title}>
      {title}
    </Title>
  );
  const body = (
    <>
      <DialogScroll className={classes.sheetBody}>
        <NoPageTabs>{children}</NoPageTabs>
      </DialogScroll>
      {actions && (
        <Group justify="flex-end" gap="xs" className={classes.sheetActions}>
          {actions}
        </Group>
      )}
    </>
  );

  return (
    <Drawer
      position="bottom"
      withCloseButton={false}
      title={title}
      onClose={onClose}
      onExitTransitionEnd={() => {
        swipe.reset();
        sheet.reset();
        onExitTransitionEnd?.();
      }}
      styles={{ ...SHELL, content: { ...SHELL.content, maxWidth: width } }}
      transitionProps={SHEET_MOTION.bottom}
      {...props}
    >
      {expandable ? (
        <Box
          data-sheet
          ref={setSheet}
          className={classes.sheet}
          data-expandable
          data-expanded={sheet.expanded || undefined}
          data-full={sheet.full || undefined}
          data-dragging={sheet.dragging || undefined}
          style={sheet.style}
          onTransitionEnd={sheet.onTransitionEnd}
        >
          <div className={classes.top} data-dragging={sheet.dragging || undefined} {...sheet.handlers}>
            <UnstyledButton
              className={classes.handle}
              // One name, its state in aria-expanded: pressed again it collapses
              aria-label={t('common.expandSheet')}
              aria-expanded={sheet.expanded}
              onClick={sheet.toggle}
            />
            {heading}
          </div>
          {body}
        </Box>
      ) : (
        <Box
          data-sheet
          className={classes.sheet}
          data-dragging={swipe.dragging || undefined}
          style={{ transform: `translateY(${swipe.offset}px)` }}
        >
          <div className={classes.top} data-dragging={swipe.dragging || undefined} {...swipe.handlers}>
            <UnstyledButton className={classes.handle} aria-label={t('common.close')} onClick={onClose} />
            {heading}
          </div>
          {body}
        </Box>
      )}
    </Drawer>
  );
}
