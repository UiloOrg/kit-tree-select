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

const value = ref('button');
const defaultOpenValue = ref('');
const panelOpen = ref(false);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Controlled open</h3>
      <UTreeSelect
        id="open-controlled"
        v-model="value"
        v-model:open="panelOpen"
        :nodes="nodes"
        :default-expanded-keys="['components']"
        placeholder="Controlled panel"
        aria-label="Controlled panel"
      />
      <button type="button" class="demo-button" @click="panelOpen = !panelOpen">
        {{ panelOpen ? 'Close panel' : 'Open panel' }}
      </button>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Default open</h3>
      <UTreeSelect
        id="open-default"
        v-model="defaultOpenValue"
        :nodes="nodes"
        default-open
        :default-expanded-keys="['components']"
        placeholder="Opened by default"
        aria-label="Opened by default"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-button {
  justify-self: start;
  min-height: var(--uilo-control-height-md);
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font: inherit;
}
</style>
