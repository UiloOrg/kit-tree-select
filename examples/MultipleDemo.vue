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
  { key: 'code', label: '代码' },
];

const value = ref<string[]>(['color']);
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    multiple
    :default-expanded-keys="['design']"
    placeholder="选择标签"
    label="内容标签"
  />
</template>
