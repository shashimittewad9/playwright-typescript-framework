import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      'node_modules',
      'playwright-report',
      'test-results',
      'allure-results',
      '.auth',
      'blob-report',
    ],
  },
  ...tseslint.configs.recommended,
);
