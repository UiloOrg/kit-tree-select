<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: '组件',
    children: [
      { key: 'button', label: '按钮' },
      { key: 'input', label: '输入框' },
    ],
  },
];

const smValue = ref('button');
const mdValue = ref('button');
const lgValue = ref('button');
</script>

<template>
  <div class="demo-row">
    <UTreeSelect
      v-model="smValue"
      :nodes="nodes"
      size="sm"
      :default-expanded-keys="['components']"
      placeholder="小尺寸"
      aria-label="小尺寸"
    />
    <UTreeSelect
      v-model="mdValue"
      :nodes="nodes"
      size="md"
      :default-expanded-keys="['components']"
      placeholder="中尺寸"
      aria-label="中尺寸"
    />
    <UTreeSelect
      v-model="lgValue"
      :nodes="nodes"
      size="lg"
      :default-expanded-keys="['components']"
      placeholder="大尺寸"
      aria-label="大尺寸"
    />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
  min-width: 0;
}

.demo-row > * {
  flex: 1 1 var(--uilo-size-220);
  min-width: 0;
}
</style>
