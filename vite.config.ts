import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite-plus';

// Kept out of the SDK's run and its type check (tsconfig.json "exclude"); the files stay verbatim copies
const KIT_TESTS_FOR_APPS = [
  'src/components/uiKit/RelativeTime/RelativeTime.test.tsx',
  'src/components/uiKit/ScrollerTabs/ScrollerTabs.test.tsx',
];
const src = (path: string) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));
// The kit's imports, as in the boilerplate: `@/` is src/, react-i18next is the SDK's own i18n (lib/i18nAdapter.ts) and
// PageLayout, which the SDK doesn't take, is the two hooks the kit's tables read (lib/pageLayoutAdapter.ts). The
// PageLayout entry comes before `@`, which would otherwise take it.
const alias = {
  '@/components/uiKit/PageLayout': src('lib/pageLayoutAdapter.ts'),
  '@': src(''),
  'react-i18next': src('lib/i18nAdapter.ts'),
};

export default defineConfig({
  plugins: [react()],
  resolve: { alias },
  // The library build (vp pack, tsdown): both entries in ESM and CJS with their types. Peer dependencies (react,
  // react-dom, @mantine/*, lucide-react) stay external — tsdown never bundles a package listed in peerDependencies.
  pack: {
    entry: { index: 'src/index.ts', react: 'src/react.ts' },
    format: ['esm', 'cjs'],
    dts: true,
    // Browser code (fetch, window); ESM keeps the .js names package.json points at, CJS is .cjs
    platform: 'browser',
    fixedExtension: false,
    unbundle: true,
    alias,
    // The kit's CSS Modules: each module's stylesheet is imported by its own JS, so an app loads only what it renders
    css: { inject: true },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    // The kit's CSS Modules are processed as in the boilerplate: its tests read their rules and computed styles
    css: true,
    include: ['src/**/*.test.{ts,tsx}'],
    // Kit tests that need an app around them: RelativeTime's switches the app's i18next (lib/i18n.ts) and reads
    // dayjs's wording; ScrollerTabs' renders PageLayout, which the SDK doesn't take
    exclude: KIT_TESTS_FOR_APPS,
  },
});
