<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'asia',
    label: '亚洲',
    children: [
      {
        key: 'china',
        label: '中国',
        children: [{ key: 'beijing', label: '北京' }],
      },
    ],
  },
];

const value = ref('beijing');
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    show-path
    path-separator=" / "
    :default-expanded-keys="['asia', 'china']"
    placeholder="选择地区"
    aria-label="选择地区"
  />
</template>
