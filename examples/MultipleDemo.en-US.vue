<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'design',
    label: 'Design',
    children: [
      { key: 'color', label: 'Color' },
      { key: 'layout', label: 'Layout' },
    ],
  },
  {
    key: 'code',
    label: 'Code',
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
    placeholder="Select up to 2 items"
    aria-label="Multiple, up to two"
  />
</template>
