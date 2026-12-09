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
    aria-label="团队成员"
  />
</template>
