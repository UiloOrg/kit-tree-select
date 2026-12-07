<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'category',
    label: 'Category',
    children: [
      { key: 'a', label: 'Option A' },
      { key: 'b', label: 'Option B' },
      { key: 'c', label: 'Option C' },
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
    placeholder="Select category"
    label="Category"
  />
</template>
