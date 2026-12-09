<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectFieldNames } from '@uilo/kit-tree-select';

interface CustomNode extends Record<string, unknown> {
  id: string;
  name: string;
  items?: CustomNode[];
}

const nodes: CustomNode[] = [
  {
    id: 'zhejiang',
    name: 'Zhejiang',
    items: [
      { id: 'hangzhou', name: 'Hangzhou' },
      { id: 'wenzhou', name: 'Wenzhou' },
    ],
  },
  {
    id: 'jiangsu',
    name: 'Jiangsu',
    items: [{ id: 'nanjing', name: 'Nanjing' }],
  },
];

const fieldNames: TreeSelectFieldNames = {
  key: 'id',
  label: 'name',
  children: 'items',
};

const value = ref('hangzhou');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    :field-names="fieldNames"
    show-path
    :default-expanded-keys="['zhejiang']"
    placeholder="Select a city"
    aria-label="Custom fields"
  />
</template>
