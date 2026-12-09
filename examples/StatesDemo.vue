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

const readOnlyValue = ref('button');
const disabledValue = ref('');
const invalidValue = ref('');
const requiredValue = ref('');
const loadingValue = ref('');
const clearableValue = ref('button');
</script>

<template>
  <div class="demo-row">
    <UTreeSelect
      id="states-readonly"
      v-model="readOnlyValue"
      :nodes="nodes"
      read-only
      :default-expanded-keys="['components']"
      aria-label="只读"
    />
    <UTreeSelect
      id="states-disabled"
      v-model="disabledValue"
      :nodes="nodes"
      disabled
      placeholder="禁用"
      aria-label="禁用"
    />
    <UTreeSelect
      id="states-invalid"
      v-model="invalidValue"
      :nodes="nodes"
      invalid
      placeholder="错误"
      aria-label="错误"
    />
    <UTreeSelect
      id="states-required"
      v-model="requiredValue"
      :nodes="nodes"
      required
      placeholder="必填"
      aria-label="必填"
    />
    <UTreeSelect
      id="states-loading"
      v-model="loadingValue"
      :nodes="nodes"
      loading
      placeholder="加载中"
      aria-label="加载中"
    >
      <template #loading>
        <span class="demo-loading">正在加载…</span>
      </template>
    </UTreeSelect>
    <UTreeSelect
      id="states-clearable"
      v-model="clearableValue"
      :nodes="nodes"
      clearable
      :default-expanded-keys="['components']"
      aria-label="可清除"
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

.demo-loading {
  color: var(--uilo-color-text-muted);
}
</style>
