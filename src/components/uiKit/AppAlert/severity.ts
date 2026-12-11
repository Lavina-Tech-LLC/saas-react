import type { MantineColor } from '@mantine/core';

import { CheckCircleIcon, ErrorIcon, InfoIcon, WarningIcon, type IconComponent } from '@/components/uiKit/Icon';

// Shared by AppAlert and AnnouncementBar (LM3 §24): one color and icon per severity

export type AlertSeverity = 'info' | 'success' | 'warning' | 'error';

export const SEVERITY: Record<AlertSeverity, { color: MantineColor; icon: IconComponent }> = {
  info: { color: 'blue', icon: InfoIcon },
  success: { color: 'green', icon: CheckCircleIcon },
  warning: { color: 'yellow', icon: WarningIcon },
  error: { color: 'red', icon: ErrorIcon },
};

/** The one action of an alert or announcement — drawn as a text button in the severity color. */
export interface AlertAction {
  label: string;
  onClick: () => void;
  icon?: IconComponent;
}
