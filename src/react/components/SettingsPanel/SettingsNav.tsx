import { Badge, Box, NavLink, Stack, ThemeIcon } from '@mantine/core';

import { ChevronRightIcon } from '@/components/uiKit/Icon';
import { ListItem } from '@/components/uiKit/List';
import { SegmentedList } from '@/components/uiKit/SegmentedList';

import { useT } from '../../context';
import type { SettingsTab, SettingsTabItem } from './settingsTabs';

interface SettingsNavProps {
  items: SettingsTabItem[];
  active: SettingsTab;
  onSelect: (tab: SettingsTab) => void;
  /** Invitations waiting: a count on Invites. */
  invites: number;
}

const count = (key: SettingsTab, invites: number) =>
  key === 'invites' && invites > 0 ? (
    <Badge size="sm" circle color="red">
      {invites}
    </Badge>
  ) : null;

// The Google Account rail: a tonal icon circle and the name; the open section sits on a pill in the dialog's tile tone
// (the second of LM3's two backgrounds, as the tiles in the section beside it)
const navStyles = {
  root: {
    width: 'fit-content',
    maxWidth: '100%',
    minHeight: 52,
    borderRadius: 999,
    padding: '6px 20px 6px 6px',
    '--nl-bg': 'var(--m3-dialog-tile)',
    '--nl-color': 'var(--mantine-color-text)',
  },
  section: { marginInlineEnd: 12 },
  // One weight whether open or not, as LM3's sidebar: a bolder label widened its pill (the pill is as wide as its label)
  // and the sections nudged as one was picked; the open one is told by its pill
  label: { fontWeight: 500 },
};

/** The sections beside the open one (from sm 840, in the settings dialog), as on myaccount.google.com. */
export function SettingsNav({ items, active, onSelect, invites }: SettingsNavProps) {
  const t = useT();
  return (
    <Box component="nav" aria-label={t('settings.menu')} w={280} px="md" pt="md" style={{ flexShrink: 0 }}>
      <Stack gap={4} align="flex-start">
        {items.map(({ key, label, icon: Icon, color }) => (
          <NavLink
            key={key}
            component="button"
            label={t(label)}
            leftSection={
              <ThemeIcon variant="light" color={color} size={40} radius="xl">
                <Icon size={20} />
              </ThemeIcon>
            }
            rightSection={count(key, invites)}
            active={key === active}
            aria-current={key === active ? 'page' : undefined}
            onClick={() => onSelect(key)}
            styles={navStyles}
          />
        ))}
      </Stack>
    </Box>
  );
}

/** The sections on phones, before one opens: a separated list — a tonal icon, the name and what it holds. */
export function SettingsSectionList({ items, onSelect, invites }: Omit<SettingsNavProps, 'active'>) {
  const t = useT();
  return (
    <SegmentedList aria-label={t('settings.menu')}>
      {items.map(({ key, label, hint, icon: Icon, color }) => (
        <ListItem
          key={key}
          headline={t(label)}
          supportingText={t(hint)}
          wrapText
          leadingType="avatar"
          leading={
            <ThemeIcon variant="light" color={color} size={40} radius="xl">
              <Icon size={20} />
            </ThemeIcon>
          }
          trailing={
            <>
              {count(key, invites)}
              <ChevronRightIcon size={20} />
            </>
          }
          onClick={() => onSelect(key)}
        />
      ))}
    </SegmentedList>
  );
}
