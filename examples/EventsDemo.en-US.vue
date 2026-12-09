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

const value = ref<string[]>(['button']);
const lastEvent = ref('No events yet');

const describe = (input: string | string[]): string =>
  Array.isArray(input) ? input.join(', ') : input;

const onUpdate = (input: string | string[]): void => {
  lastEvent.value = `Update: ${describe(input)}`;
};
const onChange = (input: string | string[]): void => {
  lastEvent.value = `Change: ${describe(input)}`;
};
const onSelect = (key: string): void => {
  lastEvent.value = `Select: ${key}`;
};
const onExpand = (keys: string[]): void => {
  lastEvent.value = `Expand: ${keys.join(', ')}`;
};
const onCheck = (keys: string[]): void => {
  lastEvent.value = `Check: ${keys.join(', ')}`;
};
const onSearch = (query: string): void => {
  lastEvent.value = `Search: ${query || 'empty'}`;
};
const onClear = (): void => {
  lastEvent.value = 'Cleared';
};
const onRemove = (key: string): void => {
  lastEvent.value = `Remove: ${key}`;
};
const onVisible = (open: boolean): void => {
  lastEvent.value = `Visibility: ${open ? 'open' : 'closed'}`;
};
const onOpen = (open: boolean): void => {
  lastEvent.value = `Panel: ${open ? 'open' : 'closed'}`;
};
const onFocus = (): void => {
  lastEvent.value = 'Focused';
};
const onBlur = (): void => {
  lastEvent.value = 'Blurred';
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
      placeholder="Select components"
      aria-label="Events demo"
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
