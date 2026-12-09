<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: 'Components',
    children: [
      { key: 'button', label: 'Button' },
      { key: 'input', label: 'Input' },
      { key: 'table', label: 'Table' },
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
    placeholder="Search components"
    aria-label="Search components"
  />
</template>
