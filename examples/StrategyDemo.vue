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
      placeholder="全部"
      aria-label="显示全部勾选"
    />
    <UTreeSelect
      v-model="parentValue"
      :nodes="nodes"
      multiple
      checkable
      show-checked-strategy="parent"
      :default-expanded-keys="['team']"
      placeholder="父级"
      aria-label="显示父级"
    />
    <UTreeSelect
      v-model="childValue"
      :nodes="nodes"
      multiple
      checkable
      show-checked-strategy="child"
      :default-expanded-keys="['team']"
      placeholder="子级"
      aria-label="显示子级"
    />
    <UTreeSelect
      v-model="strictValue"
      :nodes="nodes"
      multiple
      checkable
      check-strictly
      :default-expanded-keys="['team']"
      placeholder="不联动"
      aria-label="不联动父子"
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
