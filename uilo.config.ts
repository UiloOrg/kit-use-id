import { defineUiloConfig } from '@uilo/config/docs';
import { functions } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: functions,
  docs: {
    package: {
      kind: 'library',
      name: '@uilo/kit-use-id',
      slug: 'kit-use-id',
      siteId: 'kit',
      sitePath: 'components/kit-use-id',
      category: { 'zh-CN': '组合式函数', 'en-US': 'Hooks' },
      readmeBanner: {
        light: '/brand/uilo-kit-lockup.svg',
        dark: '/brand/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
