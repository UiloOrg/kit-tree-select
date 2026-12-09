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

const allValue = ref<string[]>(['team', 'alice', 'bob']);
const parentValue = ref<string[]>(['team']);
const childValue = ref<string[]>(['alice', 'bob']);
const strictValue = ref<string[]>(['team']);
</script>

<template>
  <div class="demo-row">
    <UTreeSelect
      v-model="allValue"
      :nodes="nodes"
      multiple
      checkable
      show-checked-strategy="all"
      :default-expanded-keys="['team']"
      placeholder="All"
      aria-label="Show all checked"
    />
    <UTreeSelect
      v-model="parentValue"
      :nodes="nodes"
      multiple
      checkable
      show-checked-strategy="parent"
      :default-expanded-keys="['team']"
      placeholder="Parent"
      aria-label="Show parent"
    />
    <UTreeSelect
      v-model="childValue"
      :nodes="nodes"
      multiple
      checkable
      show-checked-strategy="child"
      :default-expanded-keys="['team']"
      placeholder="Child"
      aria-label="Show children"
    />
    <UTreeSelect
      v-model="strictValue"
      :nodes="nodes"
      multiple
      checkable
      check-strictly
      :default-expanded-keys="['team']"
      placeholder="Strict"
      aria-label="No linkage"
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
</style>
