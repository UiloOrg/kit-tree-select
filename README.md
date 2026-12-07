# UTreeSelect Tree Select

English | [简体中文](https://github.com/UiloOrg/kit-tree-select/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Select one or more nodes from hierarchical data with search, path labels, check linkage and a mobile panel.

- Category：Form
- Since：0.1.0
- Repository：[UiloOrg/kit-tree-select](https://github.com/UiloOrg/kit-tree-select)
- Documentation：[uilo.dev/components/tree-select](https://uilo.dev/components/tree-select)

## Install

```bash
pnpm add @uilo/kit-tree-select
```

## Usage

```ts
import { UTreeSelect } from '@uilo/kit-tree-select';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'src',
    label: 'src',
    children: [
      { key: 'button', label: 'UButton.vue' },
      { key: 'table', label: 'UTable.vue' },
    ],
  },
  { key: 'docs', label: 'docs' },
];

const value = ref('button');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    :default-expanded-keys="['src']"
    placeholder="Select a file"
    label="Project files"
  />
</template>
```

### Multiple

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'design',
    label: 'Design',
    children: [
      { key: 'color', label: 'Color' },
      { key: 'layout', label: 'Layout' },
    ],
  },
  { key: 'code', label: 'Code' },
];

const value = ref<string[]>(['color']);
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    multiple
    :default-expanded-keys="['design']"
    placeholder="Select tags"
    label="Content tags"
  />
</template>
```

### Checkable and linkage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'team',
    label: 'Team',
    children: [
      { key: 'alice', label: 'Alice' },
      { key: 'bob', label: 'Bob' },
    ],
  },
];

const value = ref<string[]>(['alice']);
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    multiple
    checkable
    :default-expanded-keys="['team']"
    placeholder="Select members"
    label="Team members"
  />
</template>
```

### Search

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: 'Components',
    children: [
      { key: 'button', label: 'Button' },
      { key: 'input', label: 'Input' },
      { key: 'table', label: 'Table' },
    ],
  },
];

const value = ref('');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    searchable
    show-path
    :default-expanded-keys="['components']"
    placeholder="Search components"
    label="Component"
  />
</template>
```

### Show path

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'asia',
    label: 'Asia',
    children: [
      {
        key: 'china',
        label: 'China',
        children: [{ key: 'beijing', label: 'Beijing' }],
      },
    ],
  },
];

const value = ref('beijing');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    show-path
    :default-expanded-keys="['asia', 'china']"
    placeholder="Select region"
    label="Region"
  />
</template>
```

### Mobile panel

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'category',
    label: 'Category',
    children: [
      { key: 'a', label: 'Option A' },
      { key: 'b', label: 'Option B' },
      { key: 'c', label: 'Option C' },
    ],
  },
];

const value = ref<string[]>(['a']);
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    multiple
    checkable
    mobile-mode="sheet"
    :default-expanded-keys="['category']"
    placeholder="Select category"
    label="Category"
  />
</template>
```

### Internal components

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'root',
    label: 'Root',
    children: [
      { key: 'a', label: 'A' },
      { key: 'b', label: 'B' },
    ],
  },
];

const value = ref('');
const subComponents = { tree: { props: { indent: 24 } } };
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    :sub-components="subComponents"
    :default-expanded-keys="['root']"
    placeholder="Select a node"
    label="Node"
  />
</template>
```

### Columns

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'zj',
    label: 'Zhejiang',
    children: [
      { key: 'hz', label: 'Hangzhou' },
      { key: 'wz', label: 'Wenzhou' },
    ],
  },
  {
    key: 'js',
    label: 'Jiangsu',
    children: [
      { key: 'nj', label: 'Nanjing' },
      { key: 'wx', label: 'Wuxi' },
    ],
  },
  { key: 'fj', label: 'Fujian', disabled: true },
];

const value = ref('hz');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    mobile-mode="sheet"
    mobile-layout="columns"
    placeholder="Select a city"
    label="City"
  />
</template>
```

## API

### Props

| Prop                   | Type                                               | Default    | Description                                         |
| ---------------------- | -------------------------------------------------- | ---------- | --------------------------------------------------- |
| `modelValue?`          | `string \| string[]`                               | `—`        | Bound value; an array for multiple selection.       |
| `nodes`                | `TreeSelectNode[]`                                 | `[]`       | Root nodes.                                         |
| `multiple?`            | `boolean`                                          | `false`    | Enable multiple selection.                          |
| `checkable?`           | `boolean`                                          | `false`    | Show checkboxes; only with multiple.                |
| `checkStrictly?`       | `boolean`                                          | `false`    | Check nodes without parent-child linkage.           |
| `showCheckedStrategy?` | `'all' \| 'parent' \| 'child'`                     | `'child'`  | Checked value strategy.                             |
| `placeholder?`         | `string`                                           | `''`       | Placeholder text.                                   |
| `title?`               | `string`                                           | `''`       | Panel title.                                        |
| `size?`                | `'sm' \| 'md' \| 'lg'`                             | `'md'`     | Control size.                                       |
| `disabled?`            | `boolean`                                          | `false`    | Whether disabled.                                   |
| `invalid?`             | `boolean`                                          | `false`    | Invalid state.                                      |
| `required?`            | `boolean`                                          | `false`    | Whether required (ARIA).                            |
| `clearable?`           | `boolean`                                          | `false`    | Allow clearing.                                     |
| `loading?`             | `boolean`                                          | `false`    | Loading state.                                      |
| `searchable?`          | `boolean`                                          | `false`    | Enable search.                                      |
| `filterMethod?`        | `(query: string, node: TreeSelectNode) => boolean` | `—`        | Custom search matcher.                              |
| `maxTagCount?`         | `number`                                           | `0`        | Maximum visible tags when collapsing.               |
| `collapseTags?`        | `boolean`                                          | `false`    | Collapse overflow tags.                             |
| `showPath?`            | `boolean`                                          | `false`    | Show the full path in the trigger.                  |
| `pathSeparator?`       | `string`                                           | `'/'`      | Path separator.                                     |
| `emptyText?`           | `string`                                           | `''`       | Empty text.                                         |
| `noMatchText?`         | `string`                                           | `''`       | No-match text.                                      |
| `defaultExpandAll?`    | `boolean`                                          | `false`    | Expand all nodes by default.                        |
| `defaultExpandedKeys?` | `string[]`                                         | `[]`       | Default expanded keys.                              |
| `expandedKeys?`        | `string[]`                                         | `—`        | Expanded keys; controlled when provided.            |
| `mobileMode?`          | `'auto' \| 'popover' \| 'sheet'`                   | `'auto'`   | Panel surface mode.                                 |
| `mobileLayout?`        | `'auto' \| 'tree' \| 'drill' \| 'columns'`         | `'auto'`   | Mobile tree layout: auto, tree, drill, or columns.  |
| `treeMode?`            | `'auto' \| 'tree' \| 'drill'`                      | `'auto'`   | Tree navigation mode.                               |
| `placement?`           | `'bottom' \| 'top'`                                | `'bottom'` | Preferred panel placement.                          |
| `adaptive?`            | `boolean`                                          | `true`     | Flip when space is insufficient.                    |
| `id?`                  | `string`                                           | `''`       | Native id.                                          |
| `name?`                | `string`                                           | `''`       | Native name; written to hidden inputs.              |
| `ariaLabel?`           | `string`                                           | `''`       | Accessible name when no visible label is available. |
| `ariaLabelledby?`      | `string`                                           | `''`       | Id of the visible label.                            |
| `ariaDescribedby?`     | `string`                                           | `''`       | Id of the hint or error text.                       |
| `subComponents?`       | `SubComponents`                                    | `{}`       | Internal component configuration.                   |

### Events

| Event                 | Payload                                   | Description                          |
| --------------------- | ----------------------------------------- | ------------------------------------ |
| `update:modelValue`   | `[value: string \| string[]]`             | Bound value changed.                 |
| `change`              | `[value: string \| string[]]`             | Value changed.                       |
| `select`              | `[key: string, node?: TreeSelectNode]`    | Node selected.                       |
| `update:expandedKeys` | `[keys: string[]]`                        | Expanded keys changed.               |
| `expand`              | `[keys: string[], node?: TreeSelectNode]` | Expanded keys changed with the node. |
| `check-change`        | `[keys: string[], node?: TreeSelectNode]` | Checked keys changed with the node.  |
| `search`              | `[query: string]`                         | Search query changed.                |
| `clear`               | `[]`                                      | Value cleared.                       |
| `removeTag`           | `[key: string]`                           | Tag removed.                         |
| `visibleChange`       | `[visible: boolean]`                      | Panel visibility changed.            |

### Exposed API

| Method          | Type                                                                                                        | Description |
| --------------- | ----------------------------------------------------------------------------------------------------------- | ----------- |
| `root`          | `HTMLElement \| null`                                                                                       | —           |
| `subComponents` | `{     popover: PopoverExpose \| null;     drawer: DrawerExpose \| null;     tree: TreeExpose \| null;   }` | —           |
| `focus`         | `() => void`                                                                                                | —           |
| `open`          | `() => void`                                                                                                | —           |
| `close`         | `() => void`                                                                                                | —           |
| `clear`         | `() => void`                                                                                                | —           |

### Slots

| Slot     | Payload                                                                                                       | Description                 |
| -------- | ------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `node`   | `node: TreeSelectNode`<br>`depth: number`<br>`expanded: boolean`<br>`selected: boolean`<br>`checked: boolean` | Custom node content.        |
| `prefix` | —                                                                                                             | Leading trigger content.    |
| `suffix` | —                                                                                                             | Trailing trigger content.   |
| `empty`  | —                                                                                                             | Custom empty state.         |
| `footer` | —                                                                                                             | Custom multi-select footer. |

### Type definitions

#### `TreeSelectNode`

树形选择节点。

| Field         | Type      | Default | Description                                   |
| ------------- | --------- | ------- | --------------------------------------------- |
| `selectable?` | `boolean` | `—`     | 是否可选择；为 false 的分支节点点击时仅展开。 |

#### `SubComponents`

内部组件配置。

| Field      | Type                    | Default | Description |
| ---------- | ----------------------- | ------- | ----------- |
| `popover?` | `TreeSelectPopoverPart` | `—`     | —           |
| `drawer?`  | `TreeSelectDrawerPart`  | `—`     | —           |
| `tree?`    | `TreeSelectTreePart`    | `—`     | —           |
| `tag?`     | `TreeSelectTagPart`     | `—`     | —           |

#### `TreeSelectPopoverPart`

内部气泡配置。

| Field     | Type                          | Default | Description |
| --------- | ----------------------------- | ------- | ----------- |
| `props?`  | `Partial<PopoverProps>`       | `—`     | —           |
| `events?` | `EventHandlers<PopoverEmits>` | `—`     | —           |

#### `TreeSelectDrawerPart`

内部抽屉配置。

| Field     | Type                         | Default | Description |
| --------- | ---------------------------- | ------- | ----------- |
| `props?`  | `Partial<DrawerProps>`       | `—`     | —           |
| `events?` | `EventHandlers<DrawerEmits>` | `—`     | —           |

#### `TreeSelectTreePart`

内部树配置。

| Field     | Type                                                                  | Default | Description |
| --------- | --------------------------------------------------------------------- | ------- | ----------- |
| `props?`  | `Partial<TreeProps>`                                                  | `—`     | —           |
| `events?` | `EventHandlers<TreeEmits>`                                            | `—`     | —           |
| `slots?`  | `{     node?: TreeSlots['node'];     empty?: TreeSlots['empty'];   }` | `—`     | —           |

#### `TreeSelectTagPart`

内部标签配置。

| Field     | Type                      | Default | Description |
| --------- | ------------------------- | ------- | ----------- |
| `props?`  | `Partial<TagProps>`       | `—`     | —           |
| `events?` | `EventHandlers<TagEmits>` | `—`     | —           |
