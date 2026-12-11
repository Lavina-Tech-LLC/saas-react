import { ActionIcon, Box, Flex, Modal, ScrollArea, Title, Tooltip } from '@mantine/core';
import { useState, type ReactNode } from 'react';

import { ArrowBackIcon } from '@/components/uiKit/Icon';
import { useBelow } from '@/hooks/useScreen';
import { FULL_SCREEN_MOTION } from '@/styles/overlayMotion';
import { PAGE_PADDING_X } from '@/styles/spacing';

import { useSaaSContext } from '../../context';
import { useInvites } from '../../hooks/useInvites';
import { useOrg } from '../../hooks/useOrg';
import { ApiKeysSection } from './sections/ApiKeys/ApiKeysSection';
import { BillingSection } from './sections/BillingSection';
import { InvitesSection } from './sections/InvitesSection';
import { OrganizationSection } from './sections/Organization/OrganizationSection';
import { PeopleSection } from './sections/People/PeopleSection';
import { ProfileSection } from './sections/Profile/ProfileSection';
import { SettingsNav, SettingsSectionList } from './SettingsNav';
import { canSee, SETTINGS_TABS, type SettingsTab } from './settingsTabs';

export type { SettingsTab } from './settingsTabs';

export interface SettingsPanelProps {
  opened: boolean;
  onClose: () => void;
  /** Full-page redirect after the account is deleted and signed out. */
  afterDeleteAccountUrl?: string;
  /** Tab to open on. Role-gated tabs open as soon as the user's role in the selected org is known. */
  defaultTab?: SettingsTab;
  onOrgDeleted?: () => void;
  onOrgUpdated?: () => void;
}

const SURFACE = 'var(--mantine-color-body)';
// Phones: the M3 full-screen dialog in the page tone, a 64px top bar — ✕ (or ←) first, then the title (M3 title large,
// one line). A page, not a floating panel: its tiles take the card tone, as on a page (SegmentedList)
const FULL_SCREEN = {
  content: {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    backgroundColor: SURFACE,
    '--fl-bg': SURFACE,
    '--segment-dialog-bg': 'var(--m3-surface)',
  },
  header: { backgroundColor: SURFACE, minHeight: 64, padding: '0 var(--mantine-spacing-md) 0 8px', gap: 4 },
  title: {
    flex: 1,
    minWidth: 0,
    fontSize: '1.375rem',
    lineHeight: '1.75rem',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
  },
  close: { marginInlineStart: 0 },
  body: { flex: 1, minHeight: 0, display: 'flex', overflow: 'hidden', padding: 0 },
} as const;
// Tablets and desktop: a large dialog in the theme's look (its header, corners, tone and motion), one height whichever
// section is open, so switching never makes it jump; its tiles take the dialog's tile tone (SegmentedList, List)
const LARGE = {
  content: {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    '--modal-content-height': 'min(50rem, calc(100dvh - var(--modal-y-offset) * 2))',
  },
  header: { gap: 4 },
  body: { flex: 1, minHeight: 0, display: 'flex', overflow: 'hidden', padding: 0 },
} as const;
// Nav beside a section, up to the section's 680px and the dialog's insets
const LARGE_WIDTH = '65rem';

/**
 * The account settings, after myaccount.google.com. M3 keeps full-screen dialogs for phones: there it fills the
 * screen, one pane at a time — the list, then a section under ←. On tablets and desktop it is a large dialog over the
 * app: from sm 840 the sections are listed beside the open one, below that one pane at a time inside it. Every section
 * saves on its own.
 */
export function SettingsPanel({
  opened,
  onClose,
  afterDeleteAccountUrl,
  defaultTab = 'profile',
  onOrgDeleted,
  onOrgUpdated,
}: SettingsPanelProps) {
  const { t, user } = useSaaSContext();
  const { selectedOrg, members } = useOrg();
  const { invites } = useInvites();
  const fullScreen = useBelow('xs');
  const onePane = useBelow('sm');
  const [activeTab, setActiveTab] = useState<SettingsTab>(defaultTab);
  // Phones: a section is open (a tab asked for opens straight away)
  const [inSection, setInSection] = useState(defaultTab !== 'profile');
  // Each time the panel opens it starts on defaultTab (e.g. "Manage organizations" opens Organization)
  const [wasOpened, setWasOpened] = useState(opened);
  if (opened !== wasOpened) {
    setWasOpened(opened);
    if (opened) {
      setActiveTab(defaultTab);
      setInSection(defaultTab !== 'profile');
    }
  }

  const myRole = selectedOrg?.role ?? members.find((m) => m.userId === user?.id)?.role;
  const tabs = SETTINGS_TABS.filter((tab) => canSee(tab.role, myRole));
  // Keep the requested tab; show Profile until the role that unlocks it is known
  const shown = tabs.find((tab) => tab.key === activeTab) ?? tabs[0];
  const showList = onePane && !inSection;

  const sections: Record<SettingsTab, ReactNode> = {
    profile: <ProfileSection afterDeleteAccountUrl={afterDeleteAccountUrl} />,
    organization: <OrganizationSection onOrgDeleted={onOrgDeleted} onOrgUpdated={onOrgUpdated} />,
    people: <PeopleSection />,
    apiKeys: <ApiKeysSection />,
    invites: <InvitesSection />,
    billing: <BillingSection />,
  };
  const select = (tab: SettingsTab) => {
    setActiveTab(tab);
    setInSection(true);
  };
  const back = t('common.back');

  return (
    <Modal.Root
      opened={opened}
      onClose={onClose}
      {...(fullScreen
        ? { fullScreen: true, radius: 0, transitionProps: FULL_SCREEN_MOTION, styles: FULL_SCREEN }
        : { size: LARGE_WIDTH, styles: LARGE })}
    >
      {!fullScreen && <Modal.Overlay />}
      <Modal.Content>
        <Modal.Header>
          {onePane && inSection && (
            <Tooltip label={back}>
              <ActionIcon variant="standard" aria-label={back} onClick={() => setInSection(false)}>
                <ArrowBackIcon size={24} />
              </ActionIcon>
            </Tooltip>
          )}
          {/* Phones: the ✕ leads the bar (the ← takes its place in a section); a dialog keeps it at the end */}
          {fullScreen && !inSection && <Modal.CloseButton aria-label={t('common.close')} />}
          <Modal.Title>{onePane && inSection ? t(shown.label) : t('settings.title')}</Modal.Title>
          {!fullScreen && <Modal.CloseButton aria-label={t('common.close')} />}
        </Modal.Header>
        <Modal.Body>
          <Flex flex={1} miw={0}>
            {!onePane && <SettingsNav items={tabs} active={shown.key} onSelect={select} invites={invites.length} />}
            <ScrollArea flex={1} miw={0} scrollbars="y" type="auto">
              <Box maw={680} mx="auto" px={fullScreen ? PAGE_PADDING_X : 'lg'} pt={onePane ? 'xs' : 'md'} pb="xl">
                {showList ? (
                  <SettingsSectionList items={tabs} onSelect={select} invites={invites.length} />
                ) : (
                  <>
                    {/* Profile opens on the person (its own header), every other section on its name */}
                    {!onePane && shown.key !== 'profile' && (
                      <Title order={1} size="h2" mb="lg">
                        {t(shown.label)}
                      </Title>
                    )}
                    {sections[shown.key]}
                  </>
                )}
              </Box>
            </ScrollArea>
          </Flex>
        </Modal.Body>
      </Modal.Content>
    </Modal.Root>
  );
}
