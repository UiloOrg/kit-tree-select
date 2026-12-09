<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'design',
    label: '设计',
    children: [
      { key: 'color', label: '颜色' },
      { key: 'layout', label: '布局' },
    ],
  },
  {
    key: 'code',
    label: '代码',
    children: [
      { key: 'vue', label: 'Vue' },
      { key: 'typescript', label: 'TypeScript' },
    ],
  },
];

const value = ref<string[]>(['color', 'layout']);
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    multiple
    :min="1"
    :max="2"
    :need-confirm="false"
    :default-expanded-keys="['design', 'code']"
    placeholder="最多选择 2 项"
    aria-label="多选，最多两项"
  />
</template>
