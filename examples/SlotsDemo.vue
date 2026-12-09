<script setup lang="ts">
import { computed, ref } from 'vue';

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

const value = ref<string[]>(['button']);
const emptyValue = ref('');
const selectedCount = computed(() => value.value.length);
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">触发器与节点</h3>
      <UTreeSelect
        id="slots-tree-select"
        v-model="value"
        :nodes="nodes"
        multiple
        :default-expanded-keys="['components']"
        placeholder="自定义内容"
        aria-label="自定义内容"
      >
        <template #prefix><span class="demo-badge">#</span></template>
        <template #suffix><span class="demo-badge">⌄</span></template>
        <template #node="{ node, selected }">
          <span class="demo-option">{{ selected ? '●' : '○' }} {{ node.label }}</span>
        </template>
        <template #footer>
          <span class="demo-footer">已选 {{ selectedCount }} 项</span>
        </template>
      </UTreeSelect>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">空态</h3>
      <UTreeSelect
        id="slots-empty"
        v-model="emptyValue"
        :nodes="[]"
        placeholder="空数据"
        aria-label="空数据"
      >
        <template #empty>
          <span class="demo-empty">没有可选节点</span>
        </template>
      </UTreeSelect>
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

.demo-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}

.demo-option {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.demo-footer {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.demo-empty {
  color: var(--uilo-color-text-muted);
}
</style>
