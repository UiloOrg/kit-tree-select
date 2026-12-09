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
    name: '浙江',
    items: [
      { id: 'hangzhou', name: '杭州' },
      { id: 'wenzhou', name: '温州' },
    ],
  },
  {
    id: 'jiangsu',
    name: '江苏',
    items: [{ id: 'nanjing', name: '南京' }],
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
    placeholder="选择城市"
    aria-label="自定义字段"
  />
</template>
