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
      { key: 'carol', label: 'Carol' },
      { key: 'dave', label: 'Dave' },
      { key: 'erin', label: 'Erin' },
    ],
  },
];

const value = ref<string[]>(['alice', 'bob', 'carol', 'dave', 'erin']);
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    multiple
    checkable
    collapse-tags
    :max-tag-count="2"
    :default-expanded-keys="['team']"
    placeholder="Select members"
    aria-label="Custom tags and collapse"
  >
    <template #tag="{ label, remove }">
      <span class="demo-tag">
        {{ label }}
        <button
          type="button"
          class="demo-tag__remove"
          :aria-label="`Remove ${label}`"
          @click.stop="remove"
        >
          ×
        </button>
      </span>
    </template>
    <template #maxTagPlaceholder="{ count }">
      <span class="demo-more">{{ count }} more</span>
    </template>
  </UTreeSelect>
</template>

<style scoped>
.demo-tag {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
  padding: 0 var(--uilo-space-2);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}

.demo-tag__remove {
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font: inherit;
  line-height: var(--uilo-line-height-none);
}

.demo-more {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
