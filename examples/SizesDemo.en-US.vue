<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const nodes: TreeSelectNode[] = [
  {
    key: 'components',
    label: 'Components',
    children: [
      { key: 'button', label: 'Button' },
      { key: 'input', label: 'Input' },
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
      placeholder="Small"
      aria-label="Small size"
    />
    <UTreeSelect
      v-model="mdValue"
      :nodes="nodes"
      size="md"
      :default-expanded-keys="['components']"
      placeholder="Medium"
      aria-label="Medium size"
    />
    <UTreeSelect
      v-model="lgValue"
      :nodes="nodes"
      size="lg"
      :default-expanded-keys="['components']"
      placeholder="Large"
      aria-label="Large size"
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
