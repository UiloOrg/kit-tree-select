<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'asia',
    label: 'Asia',
    children: [
      {
        key: 'china',
        label: 'China',
        children: [{ key: 'beijing', label: 'Beijing' }],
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
    placeholder="Select region"
    aria-label="Select region"
  />
</template>
