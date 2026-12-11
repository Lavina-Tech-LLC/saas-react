import { ActionIcon, Group, Title, Tooltip } from '@mantine/core';
import { useId, type CSSProperties, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { CloseIcon } from '@/components/uiKit/Icon';

import classes from './StandardSideSheet.module.css';

export interface StandardSideSheetProps {
  /** Names it for its toggle: the button that shows and hides it carries `aria-controls` with this id (else one is made). */
  id?: string;
  title: string;
  opened: boolean;
  /** The ✕: hide it; the focus goes back to its toggle. */
  onClose: () => void;
  /** Action bar at its foot, start-aligned (M3), on a divider. */
  actions?: ReactNode;
  /** Its width — 256 (M3's standard side sheet, the website kit's) by default. */
  width?: number;
  children: ReactNode;
}

/**
 * LM3 §20 — M3's standard side sheet, as the website kit's `SideSheet modal={false}`: beside the content, in the page's
 * flow, no scrim — on the surface with an outline-variant edge on the side facing the content and no corners; the
 * title-large headline in on-surface-variant and the ✕, the content, the actions under a divider. It opens from nothing
 * to its width on the default spatial spring and closes on the fast effects one, its content keeping its width. Use
 * `SideSheet modal={false}`.
 */
export function StandardSideSheet({
  id,
  title,
  opened,
  onClose,
  actions,
  width = 256,
  children,
}: StandardSideSheetProps) {
  const { t } = useTranslation();
  const ownId = useId();
  const sheetId = id ?? ownId;
  const titleId = `${sheetId}-title`;
  const close = () => {
    onClose();
    document.querySelector<HTMLElement>(`[aria-controls="${CSS.escape(sheetId)}"]`)?.focus();
  };
  return (
    <aside
      id={sheetId}
      aria-labelledby={titleId}
      hidden={!opened}
      className={classes.sheet}
      style={{ '--sheet-width': `${width}px` } as CSSProperties}
    >
      <div className={classes.column}>
        <Group gap="2xs" wrap="nowrap" className={classes.header}>
          <Title order={2} id={titleId} className={classes.title}>
            {title}
          </Title>
          <Tooltip label={t('common.close')}>
            <ActionIcon variant="standard" aria-label={t('common.close')} onClick={close}>
              <CloseIcon size={24} />
            </ActionIcon>
          </Tooltip>
        </Group>
        <div className={classes.body}>{children}</div>
        {actions && (
          <Group gap="xs" className={classes.actions}>
            {actions}
          </Group>
        )}
      </div>
    </aside>
  );
}
