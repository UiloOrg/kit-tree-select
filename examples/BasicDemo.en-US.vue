<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'src',
    label: 'src',
    children: [
      { key: 'button', label: 'UButton.vue' },
      { key: 'table', label: 'UTable.vue' },
    ],
  },
  { key: 'docs', label: 'docs' },
];

const value = ref('button');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    :default-expanded-keys="['src']"
    placeholder="Select a file"
    aria-label="Project files"
  />
</template>
