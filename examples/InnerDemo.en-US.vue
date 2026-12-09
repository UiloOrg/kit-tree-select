<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'root',
    label: 'Root',
    children: [
      { key: 'a', label: 'A' },
      { key: 'b', label: 'B' },
    ],
  },
];

const value = ref('');
const subComponents = {
  tree: { props: { indent: 24 } },
  popover: { props: { panelClass: 'demo-panel' } },
};
</script>

<template>
  <UTreeSelect
    v-model="value"
    :nodes="nodes"
    :sub-components="subComponents"
    :default-expanded-keys="['root']"
    placeholder="Select a node"
    aria-label="Internal components"
  >
    <template #sub-component-popover-title>
      <span class="demo-title">Select a node</span>
    </template>
    <template #sub-component-drawer-header>
      <span class="demo-title">Select a node</span>
    </template>
  </UTreeSelect>
</template>

<style scoped>
.demo-title {
  font-weight: var(--uilo-font-weight-medium);
}
</style>
