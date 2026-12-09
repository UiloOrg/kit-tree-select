<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: '组件',
    children: [
      { key: 'button', label: '按钮' },
      { key: 'input', label: '输入框' },
      { key: 'table', label: '表格' },
    ],
  },
];

const value = ref('');
const match = (query: string, node: TreeSelectNode): boolean =>
  node.label.toLowerCase().includes(query.toLowerCase());
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    searchable
    show-path
    :filter-method="match"
    :default-expanded-keys="['components']"
    placeholder="搜索组件"
    aria-label="搜索组件"
  />
</template>
