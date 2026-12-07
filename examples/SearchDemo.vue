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
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    searchable
    show-path
    :default-expanded-keys="['components']"
    placeholder="搜索组件"
    label="组件"
  />
</template>
