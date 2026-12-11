import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import i18next from 'eslint-plugin-i18next';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist', 'coverage'] },

  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  i18next.configs['flat/recommended'],

  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'lucide-react',
              message:
                'LM3’s icons are Material Symbols: the kit’s @/components/uiKit/Icon, and the SDK’s own in ' +
                'react/components/ui/symbols.ts (LM3 §9).',
            },
            { name: '@tabler/icons-react', message: 'Use the kit’s icons: @/components/uiKit/Icon (LM3 §9).' },
          ],
        },
      ],
      'max-lines': ['error', { max: 200, skipBlankLines: true, skipComments: true }],
    },
  },

  // Tools that run in Node (scripts/material-symbols.mjs)
  {
    files: ['scripts/**/*.mjs'],
    languageOptions: { globals: globals.node },
  },

  // Data files and tests are exempt from the size limit; tests may use literal strings
  {
    files: ['src/i18n/locales/**', 'src/**/*.test.{ts,tsx}', 'src/test/**'],
    rules: { 'max-lines': 'off', 'i18next/no-literal-string': 'off' },
  },

  // Generated files are exempt from the size limit here, never by a disable in the file: the kit's icons and the SDK's
  // own (scripts/material-symbols.mjs)
  {
    files: ['src/components/uiKit/Icon/icons.ts', 'src/react/components/ui/symbols.ts'],
    rules: { 'max-lines': 'off' },
  },

  prettier,
);
