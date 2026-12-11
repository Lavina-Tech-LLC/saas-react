import { Box, Paper, Stack, Text, ThemeIcon } from '@mantine/core';
import type { ReactNode } from 'react';

import { type IconComponent } from '@/components/uiKit/Icon';

import classes from './EmptyState.module.css';

interface EmptyStateProps {
  icon: IconComponent;
  title: string;
  description: string;
  /** At most one next step — clear filters, create the first item, retry: a filled or outlined button, never a text
   * button (it would read as part of the description). */
  action?: ReactNode;
  /** Icon color — red for load errors (LM3 §24). */
  color?: string;
}

// LM3 §24 — page-level empty state: why it is empty, one line of guidance and at most one next step. It eases in, its
// tile a beat after the text (EmptyState.module.css)
export function EmptyState({ icon: Icon, title, description, action, color }: EmptyStateProps) {
  return (
    <Paper p="xl" className={classes.root}>
      <Stack align="center" gap="xs" ta="center">
        <ThemeIcon size={48} variant="tile" color={color} className={classes.tile}>
          <Icon size={24} />
        </ThemeIcon>
        <Text fw={600}>{title}</Text>
        <Text fz="sm" c="dimmed" maw={320}>
          {description}
        </Text>
        {action && <Box pt="sm">{action}</Box>}
      </Stack>
    </Paper>
  );
}
