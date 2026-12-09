<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'zj',
    label: '浙江',
    children: [
      { key: 'hz', label: '杭州' },
      { key: 'wz', label: '温州' },
    ],
  },
  {
    key: 'js',
    label: '江苏',
    children: [
      { key: 'nj', label: '南京' },
      { key: 'wx', label: '无锡' },
    ],
  },
  { key: 'fj', label: '福建', disabled: true },
];

const value = ref('hz');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    mobile-mode="sheet"
    mobile-layout="columns"
    placeholder="选择城市"
    aria-label="双栏分类"
  />
</template>
