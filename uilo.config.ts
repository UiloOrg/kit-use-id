import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'library',
      name: '@uilo/kit-use-id',
      slug: 'kit-use-id',
      siteId: 'kit',
      sitePath: 'components/kit-use-id',
      category: {"zh-CN":"组合式函数","en-US":"Hooks"},
      readmeBanner: {"light":"./assets/uilo-kit-lockup.svg","dark":"./assets/uilo-kit-lockup-dark.svg","alt":"Uilo Kit","width":168},
    },
  },
});
