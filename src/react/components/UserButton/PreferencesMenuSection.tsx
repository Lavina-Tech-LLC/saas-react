import { Menu, Text, useComputedColorScheme, useMantineColorScheme, type MantineColorScheme } from '@mantine/core';
import type { ReactNode } from 'react';

import { CheckIcon, DarkModeIcon, LightModeIcon, TranslateIcon } from '@/components/uiKit/Icon';

import { SUPPORTED_LOCALES, type Locale } from '../../../i18n';
import { useSaaSContext } from '../../context';

// Each language named in itself, so people find theirs whatever the current language is
const LANGUAGE_NAMES: Record<Locale, string> = { en: 'English', ru: 'Русский', uz: 'O‘zbekcha' };
// M3 marks the chosen option with a check, not a radio dot
const CHECK = <CheckIcon size={18} />;

/** A row that opens its choices to the side: the icon, the setting's name and its current value, dimmed. */
function ChoiceRow({
  icon,
  label,
  value,
  children,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  children: ReactNode;
}) {
  return (
    <Menu.Sub>
      <Menu.Sub.Target>
        <Menu.Sub.Item leftSection={icon}>
          {label}
          <Text span fz="sm" c="dimmed" ml="xs">
            {value}
          </Text>
        </Menu.Sub.Item>
      </Menu.Sub.Target>
      <Menu.Sub.Dropdown>{children}</Menu.Sub.Dropdown>
    </Menu.Sub>
  );
}

// LM3 §21 — theme and language for the whole app, each a row that opens its one-of choices: the theme through the
// host's Mantine color scheme, the language through the host's onLocaleChange (only when the host provides it)
export function PreferencesMenuSection() {
  const { t, locale, onLocaleChange } = useSaaSContext();
  // The choice (light, dark or System, which follows the device) and the scheme it shows now, for the row's icon
  const { colorScheme, setColorScheme } = useMantineColorScheme();
  const scheme = useComputedColorScheme('dark');
  const themes: Record<MantineColorScheme, string> = {
    light: t('user.light'),
    dark: t('user.dark'),
    auto: t('user.system'),
  };

  return (
    <>
      <Menu.Label>{t('user.preferences')}</Menu.Label>
      <ChoiceRow
        icon={scheme === 'dark' ? <DarkModeIcon size={20} /> : <LightModeIcon size={20} />}
        label={t('user.theme')}
        value={themes[colorScheme]}
      >
        <Menu.RadioGroup value={colorScheme} onChange={(value) => setColorScheme(value as MantineColorScheme)}>
          {(['light', 'dark', 'auto'] as const).map((option) => (
            <Menu.RadioItem key={option} value={option} checkIcon={CHECK}>
              {themes[option]}
            </Menu.RadioItem>
          ))}
        </Menu.RadioGroup>
      </ChoiceRow>
      {onLocaleChange && (
        <ChoiceRow icon={<TranslateIcon size={20} />} label={t('user.language')} value={LANGUAGE_NAMES[locale]}>
          <Menu.RadioGroup value={locale} onChange={(value) => onLocaleChange(value as Locale)}>
            {SUPPORTED_LOCALES.map((code) => (
              <Menu.RadioItem key={code} value={code} lang={code} checkIcon={CHECK}>
                {LANGUAGE_NAMES[code]}
              </Menu.RadioItem>
            ))}
          </Menu.RadioGroup>
        </ChoiceRow>
      )}
    </>
  );
}
