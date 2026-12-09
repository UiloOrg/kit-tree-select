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

const value = ref<string[]>(['button']);
const lastEvent = ref('暂无事件');

const describe = (input: string | string[]): string =>
  Array.isArray(input) ? input.join(', ') : input;

const onUpdate = (input: string | string[]): void => {
  lastEvent.value = `更新：${describe(input)}`;
};
const onChange = (input: string | string[]): void => {
  lastEvent.value = `变化：${describe(input)}`;
};
const onSelect = (key: string): void => {
  lastEvent.value = `选择：${key}`;
};
const onExpand = (keys: string[]): void => {
  lastEvent.value = `展开：${keys.join(', ')}`;
};
const onCheck = (keys: string[]): void => {
  lastEvent.value = `勾选：${keys.join(', ')}`;
};
const onSearch = (query: string): void => {
  lastEvent.value = `搜索：${query || '空'}`;
};
const onClear = (): void => {
  lastEvent.value = '已清空';
};
const onRemove = (key: string): void => {
  lastEvent.value = `移除：${key}`;
};
const onVisible = (open: boolean): void => {
  lastEvent.value = `显隐：${open ? '打开' : '关闭'}`;
};
const onOpen = (open: boolean): void => {
  lastEvent.value = `面板：${open ? '打开' : '关闭'}`;
};
const onFocus = (): void => {
  lastEvent.value = '聚焦';
};
const onBlur = (): void => {
  lastEvent.value = '失焦';
};
</script>

<template>
  <div class="demo">
    <UTreeSelect
      id="events-tree-select"
      v-model="value"
      :nodes="nodes"
      multiple
      checkable
      searchable
      show-path
      clearable
      :default-expanded-keys="['components']"
      placeholder="选择组件"
      aria-label="事件演示"
      @update:model-value="onUpdate"
      @change="onChange"
      @select="onSelect"
      @update:expanded-keys="onExpand"
      @expand="onExpand"
      @check-change="onCheck"
      @search="onSearch"
      @clear="onClear"
      @remove-tag="onRemove"
      @visible-change="onVisible"
      @update:open="onOpen"
      @focus="onFocus"
      @blur="onBlur"
    />
    <p class="demo-event">{{ lastEvent }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-event {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
