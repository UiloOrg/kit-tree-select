<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectNode } from '@uilo/kit-tree-select';

const branchNodes: TreeSelectNode[] = [
  {
    key: 'root',
    label: '根',
    children: [
      {
        key: 'mid',
        label: '中',
        children: [{ key: 'leaf', label: '叶' }],
      },
      { key: 'other', label: '另' },
    ],
  },
];

const flatNodes: TreeSelectNode[] = [
  {
    key: 'root',
    label: '根',
    children: [
      { key: 'a', label: '甲' },
      { key: 'b', label: '乙' },
      { key: 'c', label: '丙' },
    ],
  },
];

const sheetAutoValue = ref('');
const sheetExplicitValue = ref('');
const sheetDrillValue = ref('');
const sheetTreeModeValue = ref('');
const sheetMultiValue = ref<string[]>(['a']);
const sheetOverValue = ref<string[]>(['a', 'b']);
const sheetCheckValue = ref<string[]>(['a']);
</script>

<template>
  <div class="lab">
    <section id="ts-sheet-auto" class="lab-item">
      <UTreeSelect
        v-model="sheetAutoValue"
        :nodes="flatNodes"
        mobile-mode="sheet"
        :default-expanded-keys="['root']"
        placeholder="自动面板"
        aria-label="自动面板"
      />
    </section>

    <section id="ts-sheet-explicit" class="lab-item">
      <UTreeSelect
        v-model="sheetExplicitValue"
        :nodes="flatNodes"
        mobile-mode="sheet"
        mobile-layout="tree"
        :default-expanded-keys="['root']"
        placeholder="显式树布局"
        aria-label="显式树布局"
      />
    </section>

    <section id="ts-sheet-drill" class="lab-item">
      <UTreeSelect
        v-model="sheetDrillValue"
        :nodes="branchNodes"
        mobile-mode="sheet"
        tree-mode="drill"
        placeholder="逐级下钻"
        aria-label="逐级下钻"
      />
    </section>

    <section id="ts-sheet-tree-mode" class="lab-item">
      <UTreeSelect
        v-model="sheetTreeModeValue"
        :nodes="flatNodes"
        mobile-mode="sheet"
        tree-mode="tree"
        :default-expanded-keys="['root']"
        placeholder="树模式"
        aria-label="树模式"
      />
    </section>

    <section id="ts-sheet-multi" class="lab-item">
      <UTreeSelect
        v-model="sheetMultiValue"
        :nodes="flatNodes"
        multiple
        mobile-mode="sheet"
        :min="2"
        :max="2"
        :default-expanded-keys="['root']"
        placeholder="多选限制"
        aria-label="多选限制"
      />
    </section>

    <section id="ts-sheet-over" class="lab-item">
      <UTreeSelect
        v-model="sheetOverValue"
        :nodes="flatNodes"
        multiple
        mobile-mode="sheet"
        :max="1"
        :default-expanded-keys="['root']"
        placeholder="超出上限"
        aria-label="超出上限"
      />
    </section>

    <section id="ts-sheet-check" class="lab-item">
      <UTreeSelect
        v-model="sheetCheckValue"
        :nodes="flatNodes"
        multiple
        checkable
        mobile-mode="sheet"
        show-checked-strategy="parent"
        :default-expanded-keys="['root']"
        placeholder="勾选草稿"
        aria-label="勾选草稿"
      />
    </section>
  </div>
</template>

<style scoped>
.lab {
  display: grid;
  gap: var(--uilo-space-6);
  max-width: var(--uilo-size-420);
  padding: var(--uilo-space-4);
}

.lab-item {
  display: grid;
  gap: var(--uilo-space-2);
}
</style>
