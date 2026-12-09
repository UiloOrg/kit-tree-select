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
    placeholder="选择节点"
    aria-label="内部组件"
  >
    <template #sub-component-popover-title>
      <span class="demo-title">选择节点</span>
    </template>
    <template #sub-component-drawer-header>
      <span class="demo-title">选择节点</span>
    </template>
  </UTreeSelect>
</template>

<style scoped>
.demo-title {
  font-weight: var(--uilo-font-weight-medium);
}
</style>
