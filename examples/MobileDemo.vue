<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'category',
    label: '分类',
    children: [
      { key: 'a', label: '选项 A' },
      { key: 'b', label: '选项 B' },
      { key: 'c', label: '选项 C' },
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
    placeholder="选择分类"
    label="分类"
  />
</template>
