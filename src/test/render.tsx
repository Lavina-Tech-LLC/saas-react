import {
  createTheme,
  DEFAULT_THEME,
  defaultVariantColorsResolver,
  MantineProvider,
  type VariantColorsResolver,
} from '@mantine/core';
import { render as rtlRender } from '@testing-library/react';
import type { ReactNode } from 'react';

import type { Org, ProjectSettings, User } from '../auth/types';
import type { SaaSSupport } from '../core/client';
import { createTranslate, type Locale } from '../i18n';
import { SaaSContext } from '../react/context';
import { InvitesContext, OrgContext, type InvitesState, type OrgState } from '../react/sharedState';

const asyncNoop = vi.fn(async () => null);

/** Every hook/client call resolves to null unless the test overrides it. */
function stubOrg(overrides: Partial<OrgState>): OrgState {
  const base = new Proxy({}, { get: () => asyncNoop }) as OrgState;
  return Object.assign(Object.create(base), {
    orgs: [],
    selectedOrg: null,
    members: [],
    invites: [],
    inviteLinks: [],
    roles: [],
    isLoading: false,
    isLoaded: true,
    error: null,
    setError: vi.fn(),
    getInviteLinkUrl: () => '',
    ...overrides,
  });
}

function stubInvites(overrides: Partial<InvitesState>): InvitesState {
  return {
    invites: [],
    isLoading: false,
    error: null,
    setError: vi.fn(),
    refresh: vi.fn(),
    accept: asyncNoop,
    decline: vi.fn(async () => true),
    ...overrides,
  } as InvitesState;
}

export interface SaaSTestOptions {
  user?: User | null;
  settings?: Partial<ProjectSettings>;
  selectedOrg?: Partial<Org> | null;
  org?: Partial<OrgState>;
  invites?: Partial<InvitesState>;
  /** Methods on `client.auth`; anything not given resolves to null. */
  auth?: Record<string, unknown>;
  /** Host language callback — turns on the Language picker. */
  onLocaleChange?: (locale: Locale) => void;
}

export const testUser: User = {
  id: 'u1',
  email: 'ali@example.com',
  provider: 'email',
  emailVerified: true,
  metadata: {},
  name: 'Ali Karimov',
};

/** Renders inside MantineProvider + the SDK contexts with a stubbed client — no network. */
export function renderWithSaaS(ui: ReactNode, options: SaaSTestOptions = {}) {
  const auth = new Proxy(options.auth ?? {}, {
    get: (target, key) => (target as Record<string, unknown>)[key as string] ?? asyncNoop,
  });
  const client = { auth } as unknown as SaaSSupport;
  const result = rtlRender(saasTree(ui, options, client));
  return {
    ...result,
    /** Re-renders the same tree with changed options — e.g. `{ user }` once a session starts — keeping the client. */
    rerenderWithSaaS: (next: SaaSTestOptions) => result.rerender(saasTree(ui, { ...options, ...next }, client)),
  };
}

function saasTree(ui: ReactNode, options: SaaSTestOptions, client: SaaSSupport) {
  const value = {
    client,
    user: options.user === undefined ? null : options.user,
    isLoaded: true,
    settings: (options.settings ?? {}) as ProjectSettings,
    locale: 'en' as const,
    t: createTranslate('en'),
    onLocaleChange: options.onLocaleChange,
  };
  const org = stubOrg({ selectedOrg: (options.selectedOrg as Org) ?? null, ...options.org });

  return (
    <MantineProvider env="test">
      <SaaSContext.Provider value={value}>
        <OrgContext.Provider value={org}>
          <InvitesContext.Provider value={stubInvites(options.invites ?? {})}>{ui}</InvitesContext.Provider>
        </OrgContext.Provider>
      </SaaSContext.Provider>
    </MantineProvider>
  );
}

// The kit's own tests (copied from the boilerplate): its components under Mantine, outside a SaaSProvider. The LM3
// theme lives in the host app; this stands in for the parts of it the kit's tests read, with the answers LStudio's
// theme gives: the primary color named `brand` (the kit's ACTION_COLOR uses the name), the brand's filled in M3's
// primary, ThemeIcon's `tile` in the tonal colors (styles/theme.ts) and the sheets' tone and title
// (styles/themeOverlays.ts).
const hostResolver: VariantColorsResolver = (input) => {
  if (input.variant === 'tile') return defaultVariantColorsResolver({ ...input, variant: 'light' });
  const colors = defaultVariantColorsResolver(input);
  const brand = input.variant === 'filled' && (input.color === undefined || input.color === 'brand');
  return brand ? { ...colors, background: 'var(--m3-primary)', color: 'var(--m3-on-primary)' } : colors;
};
const SHEET = 'var(--m3-dialog)';
const HOST_LIKE = createTheme({
  primaryColor: 'brand',
  colors: { brand: DEFAULT_THEME.colors.blue },
  variantColorResolver: hostResolver,
  components: {
    Drawer: {
      styles: {
        title: { fontWeight: 400, fontSize: '1.375rem', color: 'var(--m3-on-surface-variant)' },
        content: { backgroundColor: SHEET, '--fl-bg': SHEET },
      },
    },
  },
});
function MantineOnly({ children }: { children: ReactNode }) {
  return (
    <MantineProvider theme={HOST_LIKE} env="test">
      {children}
    </MantineProvider>
  );
}
export const render = (ui: ReactNode) => rtlRender(ui, { wrapper: MantineOnly });
