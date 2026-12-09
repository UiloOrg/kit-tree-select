<script setup lang="ts">
import { computed, ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: 'Components',
    children: [
      { key: 'button', label: 'Button' },
      { key: 'input', label: 'Input' },
    ],
  },
];

const value = ref<string[]>(['button']);
const emptyValue = ref('');
const selectedCount = computed(() => value.value.length);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Trigger and nodes</h3>
      <UTreeSelect
        id="slots-tree-select"
        v-model="value"
        :nodes="nodes"
        multiple
        :default-expanded-keys="['components']"
        placeholder="Custom content"
        aria-label="Custom content"
      >
        <template #prefix><span class="demo-badge">#</span></template>
        <template #suffix><span class="demo-badge">⌄</span></template>
        <template #node="{ node, selected }">
          <span class="demo-option">{{ selected ? '●' : '○' }} {{ node.label }}</span>
        </template>
        <template #footer>
          <span class="demo-footer">{{ selectedCount }} selected</span>
        </template>
      </UTreeSelect>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Empty state</h3>
      <UTreeSelect
        id="slots-empty"
        v-model="emptyValue"
        :nodes="[]"
        placeholder="Empty"
        aria-label="Empty"
      >
        <template #empty>
          <span class="demo-empty">No nodes available</span>
        </template>
      </UTreeSelect>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}

.demo-option {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.demo-footer {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.demo-empty {
  color: var(--uilo-color-text-muted);
}
</style>
