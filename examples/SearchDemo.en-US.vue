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
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    searchable
    show-path
    :default-expanded-keys="['components']"
    placeholder="Search components"
    label="Component"
  />
</template>
