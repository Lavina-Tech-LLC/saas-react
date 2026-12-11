import { Avatar, Center, Menu, Text } from '@mantine/core';
import type { ReactNode } from 'react';

import { CheckIcon, DomainIcon } from '@/components/uiKit/Icon';

import type { Org } from '../../../auth/types';
import { useSaaSContext } from '../../context';
import { useOrg } from '../../hooks/useOrg';
import { orgInitials } from '../ui/initials';
import { roleLabel } from '../ui/RoleBadge';
import { TuneIcon } from '../ui/symbols';

// The organizations' avatars, and the slot the section's own icons sit centred in, so every label in the section starts
// on one line (as Google's account switcher sets "Add another account" under the accounts)
const AVATAR = 26;
const slot = (icon: ReactNode) => <Center w={AVATAR}>{icon}</Center>;

interface OrgMenuSectionProps {
  onSelect: (org: Org) => void;
  /** Opens Settings on the Organization tab — the list, switching and creating live there. */
  onManage: () => void;
  onOrgSettingsClick?: (org: Org) => void;
}

// LM3 §21 — the organization switcher (the current one ✓) and a way into Settings → Organization, where they are
// created. Each row is two lines, as Google's account switcher draws its accounts: the name, then the role under it, so
// a long name or a long role ("Administrator", "Администратор") never pushes the ✓ out of the menu — the name is cut
// with "…" instead
export function OrgMenuSection({ onSelect, onManage, onOrgSettingsClick }: OrgMenuSectionProps) {
  const { t } = useSaaSContext();
  const { orgs, selectedOrg } = useOrg();

  return (
    <>
      <Menu.Label>{t('org.section')}</Menu.Label>
      {orgs.map((org) => {
        const active = selectedOrg?.id === org.id;
        return (
          <Menu.Item
            key={org.id}
            onClick={() => onSelect(org)}
            aria-current={active || undefined}
            leftSection={
              <Avatar size={AVATAR} radius="md" color="initials" name={org.name} src={org.avatarUrl}>
                {orgInitials(org.name)}
              </Avatar>
            }
            rightSection={active && <CheckIcon size={20} style={{ color: 'var(--m3-indicator)' }} />}
          >
            {/* Spans, as a button holds no paragraphs; block, so each cuts on its own line */}
            <Text component="span" display="block" fz="sm" fw={active ? 600 : 500} truncate>
              {org.name}
            </Text>
            {org.role && (
              <Text component="span" display="block" fz="xs" c="dimmed" truncate>
                {roleLabel(t, org.role)}
              </Text>
            )}
          </Menu.Item>
        );
      })}
      <Menu.Item leftSection={slot(<DomainIcon size={20} />)} onClick={onManage}>
        {t('org.manage')}
      </Menu.Item>
      {selectedOrg && onOrgSettingsClick && (
        <Menu.Item leftSection={slot(<TuneIcon size={20} />)} onClick={() => onOrgSettingsClick(selectedOrg)}>
          {t('org.settings')}
        </Menu.Item>
      )}
    </>
  );
}
