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
    aria-label="Team members"
  />
</template>
