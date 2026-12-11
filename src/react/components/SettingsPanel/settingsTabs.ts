import type { MantineColor } from '@mantine/core';

import {
  CreditCardIcon,
  DomainIcon,
  GroupIcon,
  MailIcon,
  PersonIcon,
  type IconComponent,
} from '@/components/uiKit/Icon';

import type { TranslationKey } from '../../../i18n';
import { KeyIcon } from '../ui/symbols';

export type SettingsTab = 'profile' | 'organization' | 'people' | 'apiKeys' | 'invites' | 'billing';
export type SettingsRole = 'any' | 'admin' | 'owner';

export interface SettingsTabItem {
  key: SettingsTab;
  label: TranslationKey;
  /** What the section holds, under its name in the phone list. */
  hint: TranslationKey;
  icon: IconComponent;
  /** The icon's tint by meaning (LM3 §13). */
  color: MantineColor;
  /** Who sees it: everyone, admins and owners, or the owner. */
  role: SettingsRole;
}

export const SETTINGS_TABS: SettingsTabItem[] = [
  {
    key: 'profile',
    label: 'settings.tab.profile',
    hint: 'settings.tabHint.profile',
    icon: PersonIcon,
    color: 'brand',
    role: 'any',
  },
  {
    key: 'organization',
    label: 'settings.tab.organization',
    hint: 'settings.tabHint.organization',
    icon: DomainIcon,
    color: 'indigo',
    role: 'any',
  },
  {
    key: 'people',
    label: 'settings.tab.people',
    hint: 'settings.tabHint.people',
    icon: GroupIcon,
    color: 'teal',
    role: 'admin',
  },
  {
    key: 'apiKeys',
    label: 'settings.tab.apiKeys',
    hint: 'settings.tabHint.apiKeys',
    icon: KeyIcon,
    color: 'orange',
    role: 'admin',
  },
  {
    key: 'invites',
    label: 'settings.tab.invites',
    hint: 'settings.tabHint.invites',
    icon: MailIcon,
    color: 'violet',
    role: 'any',
  },
  {
    key: 'billing',
    label: 'settings.tab.billing',
    hint: 'settings.tabHint.billing',
    icon: CreditCardIcon,
    color: 'pink',
    role: 'owner',
  },
];

/** Whether a member with `myRole` in the selected organization sees a tab for `role`. */
export const canSee = (role: SettingsRole, myRole: string | undefined) =>
  role === 'any' || myRole === 'owner' || (role === 'admin' && myRole === 'admin');
