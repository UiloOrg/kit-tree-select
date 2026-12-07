<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'root',
    label: '根',
    children: [
      { key: 'a', label: '甲' },
      { key: 'b', label: '乙' },
    ],
  },
];

const value = ref('');
const subComponents = { tree: { props: { indent: 24 } } };
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    :sub-components="subComponents"
    :default-expanded-keys="['root']"
    placeholder="选择节点"
    label="节点"
  />
</template>
