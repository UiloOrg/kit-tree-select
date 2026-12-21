import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UTreeSelect',
      slug: 'tree-select',
      siteId: 'kit',
      sitePath: 'components/tree-select',
      category: { 'zh-CN': '表单', 'en-US': 'Form' },
      since: '0.1.0',
      examplesOrder: [
        'BasicDemo',
        'SizesDemo',
        'MultipleDemo',
        'CheckableDemo',
        'StrategyDemo',
        'SearchDemo',
        'PathDemo',
        'CollapseTagsDemo',
        'StatesDemo',
        'FieldNamesDemo',
        'SlotsDemo',
        'EventsDemo',
        'OpenDemo',
        'InnerDemo',
        'ColumnsDemo',
      ],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
