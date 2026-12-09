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
    ],
  },
];

const readOnlyValue = ref('button');
const disabledValue = ref('');
const invalidValue = ref('');
const requiredValue = ref('');
const loadingValue = ref('');
const clearableValue = ref('button');
</script>

<template>
  <div class="demo-row">
    <UTreeSelect
      id="states-readonly"
      v-model="readOnlyValue"
      :nodes="nodes"
      read-only
      :default-expanded-keys="['components']"
      aria-label="Read-only"
    />
    <UTreeSelect
      id="states-disabled"
      v-model="disabledValue"
      :nodes="nodes"
      disabled
      placeholder="Disabled"
      aria-label="Disabled"
    />
    <UTreeSelect
      id="states-invalid"
      v-model="invalidValue"
      :nodes="nodes"
      invalid
      placeholder="Invalid"
      aria-label="Invalid"
    />
    <UTreeSelect
      id="states-required"
      v-model="requiredValue"
      :nodes="nodes"
      required
      placeholder="Required"
      aria-label="Required"
    />
    <UTreeSelect
      id="states-loading"
      v-model="loadingValue"
      :nodes="nodes"
      loading
      placeholder="Loading"
      aria-label="Loading"
    >
      <template #loading>
        <span class="demo-loading">Loading…</span>
      </template>
    </UTreeSelect>
    <UTreeSelect
      id="states-clearable"
      v-model="clearableValue"
      :nodes="nodes"
      clearable
      :default-expanded-keys="['components']"
      aria-label="Clearable"
    />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
  min-width: 0;
}

.demo-row > * {
  flex: 1 1 var(--uilo-size-220);
  min-width: 0;
}

.demo-loading {
  color: var(--uilo-color-text-muted);
}
</style>
