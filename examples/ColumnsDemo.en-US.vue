<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'zj',
    label: 'Zhejiang',
    children: [
      { key: 'hz', label: 'Hangzhou' },
      { key: 'wz', label: 'Wenzhou' },
    ],
  },
  {
    key: 'js',
    label: 'Jiangsu',
    children: [
      { key: 'nj', label: 'Nanjing' },
      { key: 'wx', label: 'Wuxi' },
    ],
  },
  { key: 'fj', label: 'Fujian', disabled: true },
];

const value = ref('hz');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    mobile-mode="sheet"
    mobile-layout="columns"
    placeholder="Select a city"
    aria-label="Columns"
  />
</template>
