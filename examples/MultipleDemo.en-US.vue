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
  { key: 'code', label: 'Code' },
];

const value = ref<string[]>(['color']);
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    multiple
    :default-expanded-keys="['design']"
    placeholder="Select tags"
    label="Content tags"
  />
</template>
