# UTreeSelect 树形选择器

[English](https://github.com/UiloOrg/kit-tree-select/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

从层级数据中选择单个或多个节点，支持搜索、路径、勾选联动与移动端面板。

- 分类：表单
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-tree-select](https://github.com/UiloOrg/kit-tree-select)
- 文档：[uilo.dev/zh-CN/components/tree-select](https://uilo.dev/zh-CN/components/tree-select)

## 安装

```bash
pnpm add @uilo/kit-tree-select
```

## 使用

```ts
import { UTreeSelect } from '@uilo/kit-tree-select';
```

## 示例

### 基础用法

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
    placeholder="选择文件"
    label="项目文件"
  />
</template>
```

### 多选

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'design',
    label: '设计',
    children: [
      { key: 'color', label: '颜色' },
      { key: 'layout', label: '布局' },
    ],
  },
  { key: 'code', label: '代码' },
];

const value = ref<string[]>(['color']);
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    multiple
    :default-expanded-keys="['design']"
    placeholder="选择标签"
    label="内容标签"
  />
</template>
```

### 勾选与联动

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'team',
    label: '团队',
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
    placeholder="选择成员"
    label="团队成员"
  />
</template>
```

### 搜索

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: '组件',
    children: [
      { key: 'button', label: '按钮' },
      { key: 'input', label: '输入框' },
      { key: 'table', label: '表格' },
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
    placeholder="搜索组件"
    label="组件"
  />
</template>
```

### 显示路径

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'asia',
    label: '亚洲',
    children: [
      {
        key: 'china',
        label: '中国',
        children: [{ key: 'beijing', label: '北京' }],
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
    placeholder="选择地区"
    label="地区"
  />
</template>
```

### 移动端面板

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'category',
    label: '分类',
    children: [
      { key: 'a', label: '选项 A' },
      { key: 'b', label: '选项 B' },
      { key: 'c', label: '选项 C' },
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
    placeholder="选择分类"
    label="分类"
  />
</template>
```

### 内部组件

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'root',
    label: '根',
    children: [
      { key: 'a', label: '甲' },
      { key: 'b', label: '乙' },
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
    placeholder="选择节点"
    label="节点"
  />
</template>
```

### 双栏分类

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'zj',
    label: '浙江',
    children: [
      { key: 'hz', label: '杭州' },
      { key: 'wz', label: '温州' },
    ],
  },
  {
    key: 'js',
    label: '江苏',
    children: [
      { key: 'nj', label: '南京' },
      { key: 'wx', label: '无锡' },
    ],
  },
  { key: 'fj', label: '福建', disabled: true },
];

const value = ref('hz');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    mobile-mode="sheet"
    mobile-layout="columns"
    placeholder="选择城市"
    label="城市"
  />
</template>
```

## API

### 属性

| 属性                   | 类型                                               | 默认值     | 说明                                                        |
| ---------------------- | -------------------------------------------------- | ---------- | ----------------------------------------------------------- |
| `modelValue?`          | `string \| string[]`                               | `—`        | 双向绑定值；多选为数组。                                    |
| `nodes`                | `TreeSelectNode[]`                                 | `[]`       | 根节点。                                                    |
| `multiple?`            | `boolean`                                          | `false`    | 是否多选。                                                  |
| `checkable?`           | `boolean`                                          | `false`    | 是否显示复选框；仅多选时生效。                              |
| `checkStrictly?`       | `boolean`                                          | `false`    | 勾选不联动父子节点。                                        |
| `showCheckedStrategy?` | `'all' \| 'parent' \| 'child'`                     | `'child'`  | 勾选结果策略。                                              |
| `placeholder?`         | `string`                                           | `''`       | 占位文案。                                                  |
| `title?`               | `string`                                           | `''`       | 面板标题。                                                  |
| `size?`                | `'sm' \| 'md' \| 'lg'`                             | `'md'`     | 尺寸档位。                                                  |
| `disabled?`            | `boolean`                                          | `false`    | 是否禁用。                                                  |
| `invalid?`             | `boolean`                                          | `false`    | 错误态。                                                    |
| `required?`            | `boolean`                                          | `false`    | 是否必填（ARIA）。                                          |
| `clearable?`           | `boolean`                                          | `false`    | 是否可清除。                                                |
| `loading?`             | `boolean`                                          | `false`    | 受控加载状态。                                              |
| `searchable?`          | `boolean`                                          | `false`    | 是否可搜索。                                                |
| `filterMethod?`        | `(query: string, node: TreeSelectNode) => boolean` | `—`        | 自定义搜索匹配。                                            |
| `maxTagCount?`         | `number`                                           | `0`        | 折叠标签时展示数量。                                        |
| `collapseTags?`        | `boolean`                                          | `false`    | 是否折叠超出数量的标签。                                    |
| `showPath?`            | `boolean`                                          | `false`    | 是否在触发器中显示完整路径。                                |
| `pathSeparator?`       | `string`                                           | `'/'`      | 路径分隔符。                                                |
| `emptyText?`           | `string`                                           | `''`       | 空数据文案。                                                |
| `noMatchText?`         | `string`                                           | `''`       | 无匹配文案。                                                |
| `defaultExpandAll?`    | `boolean`                                          | `false`    | 默认展开全部节点。                                          |
| `defaultExpandedKeys?` | `string[]`                                         | `[]`       | 默认展开的节点键。                                          |
| `expandedKeys?`        | `string[]`                                         | `—`        | 展开的节点键；传入时受控。                                  |
| `mobileMode?`          | `'auto' \| 'popover' \| 'sheet'`                   | `'auto'`   | 面板出现方式。                                              |
| `mobileLayout?`        | `'auto' \| 'tree' \| 'drill' \| 'columns'`         | `'auto'`   | 移动端树布局：auto 按深度选择，columns 为左分类右选项双栏。 |
| `treeMode?`            | `'auto' \| 'tree' \| 'drill'`                      | `'auto'`   | 树的移动端导航方式；保留兼容，建议使用 mobileLayout。       |
| `placement?`           | `'bottom' \| 'top'`                                | `'bottom'` | 面板首选方向。                                              |
| `adaptive?`            | `boolean`                                          | `true`     | 空间不足时自动翻转。                                        |
| `id?`                  | `string`                                           | `''`       | 原生 id。                                                   |
| `name?`                | `string`                                           | `''`       | 原生 name；提交时写入隐藏 input。                           |
| `ariaLabel?`           | `string`                                           | `''`       | 无可见标签时的可访问名称。                                  |
| `ariaLabelledby?`      | `string`                                           | `''`       | 关联可见标签的 id。                                         |
| `ariaDescribedby?`     | `string`                                           | `''`       | 关联提示或错误文本的 id。                                   |
| `subComponents?`       | `SubComponents`                                    | `{}`       | 内部组件配置。                                              |

### 事件

| 事件                  | 参数                                      | 说明 |
| --------------------- | ----------------------------------------- | ---- |
| `update:modelValue`   | `[value: string \| string[]]`             | —    |
| `change`              | `[value: string \| string[]]`             | —    |
| `select`              | `[key: string, node?: TreeSelectNode]`    | —    |
| `update:expandedKeys` | `[keys: string[]]`                        | —    |
| `expand`              | `[keys: string[], node?: TreeSelectNode]` | —    |
| `check-change`        | `[keys: string[], node?: TreeSelectNode]` | —    |
| `search`              | `[query: string]`                         | —    |
| `clear`               | `[]`                                      | —    |
| `removeTag`           | `[key: string]`                           | —    |
| `visibleChange`       | `[visible: boolean]`                      | —    |

### 实例方法

| 方法            | 类型                                                                                                        | 说明 |
| --------------- | ----------------------------------------------------------------------------------------------------------- | ---- |
| `root`          | `HTMLElement \| null`                                                                                       | —    |
| `subComponents` | `{     popover: PopoverExpose \| null;     drawer: DrawerExpose \| null;     tree: TreeExpose \| null;   }` | —    |
| `focus`         | `() => void`                                                                                                | —    |
| `open`          | `() => void`                                                                                                | —    |
| `close`         | `() => void`                                                                                                | —    |
| `clear`         | `() => void`                                                                                                | —    |

### 插槽

| 插槽     | 参数                                                                                                          | 说明             |
| -------- | ------------------------------------------------------------------------------------------------------------- | ---------------- |
| `node`   | `node: TreeSelectNode`<br>`depth: number`<br>`expanded: boolean`<br>`selected: boolean`<br>`checked: boolean` | 自定义节点内容。 |
| `prefix` | —                                                                                                             | 触发器左侧内容。 |
| `suffix` | —                                                                                                             | 触发器右侧内容。 |
| `empty`  | —                                                                                                             | 空状态。         |
| `footer` | —                                                                                                             | 多选底部操作区。 |

### 类型定义

#### `TreeSelectNode`

树形选择节点。

| 字段          | 类型      | 默认值 | 说明                                          |
| ------------- | --------- | ------ | --------------------------------------------- |
| `selectable?` | `boolean` | `—`    | 是否可选择；为 false 的分支节点点击时仅展开。 |

#### `SubComponents`

内部组件配置。

| 字段       | 类型                    | 默认值 | 说明 |
| ---------- | ----------------------- | ------ | ---- |
| `popover?` | `TreeSelectPopoverPart` | `—`    | —    |
| `drawer?`  | `TreeSelectDrawerPart`  | `—`    | —    |
| `tree?`    | `TreeSelectTreePart`    | `—`    | —    |
| `tag?`     | `TreeSelectTagPart`     | `—`    | —    |

#### `TreeSelectPopoverPart`

内部气泡配置。

| 字段      | 类型                          | 默认值 | 说明 |
| --------- | ----------------------------- | ------ | ---- |
| `props?`  | `Partial<PopoverProps>`       | `—`    | —    |
| `events?` | `EventHandlers<PopoverEmits>` | `—`    | —    |

#### `TreeSelectDrawerPart`

内部抽屉配置。

| 字段      | 类型                         | 默认值 | 说明 |
| --------- | ---------------------------- | ------ | ---- |
| `props?`  | `Partial<DrawerProps>`       | `—`    | —    |
| `events?` | `EventHandlers<DrawerEmits>` | `—`    | —    |

#### `TreeSelectTreePart`

内部树配置。

| 字段      | 类型                                                                  | 默认值 | 说明 |
| --------- | --------------------------------------------------------------------- | ------ | ---- |
| `props?`  | `Partial<TreeProps>`                                                  | `—`    | —    |
| `events?` | `EventHandlers<TreeEmits>`                                            | `—`    | —    |
| `slots?`  | `{     node?: TreeSlots['node'];     empty?: TreeSlots['empty'];   }` | `—`    | —    |

#### `TreeSelectTagPart`

内部标签配置。

| 字段      | 类型                      | 默认值 | 说明 |
| --------- | ------------------------- | ------ | ---- |
| `props?`  | `Partial<TagProps>`       | `—`    | —    |
| `events?` | `EventHandlers<TagEmits>` | `—`    | —    |
