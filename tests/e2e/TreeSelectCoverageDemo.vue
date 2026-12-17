<script setup lang="ts">
import { ref } from 'vue';

import { UTreeSelect, type TreeSelectExpose, type TreeSelectNode } from '@uilo/kit-tree-select';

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

const teamNodes: TreeSelectNode[] = [
  {
    key: 'team',
    label: '团队',
    children: [
      { key: 'alice', label: 'Alice' },
      { key: 'bob', label: 'Bob' },
    ],
  },
];

const filterNodes: TreeSelectNode[] = [
  {
    key: 'group',
    label: '分组',
    children: [
      { key: 'target', label: '目标' },
      { key: 'other', label: '其他' },
    ],
  },
];

const expandValue = ref('');
const controlledValue = ref('');
const expandedKeys = ref<string[]>(['root']);
const unknownValue = ref<string[]>(['team', 'ghost']);
const filterValue = ref('');

const customFilter = (query: string, node: TreeSelectNode): boolean =>
  query.trim().toLowerCase() === 'needle' && node.key === 'target';

const toggleExpanded = (): void => {
  expandedKeys.value = ['root', 'mid'];
};

const exposeRef = ref<TreeSelectExpose | null>(null);
const exposeValue = ref('');
const exposeInfo = ref('');

const readExpose = (): void => {
  const root = exposeRef.value?.root;
  const parts = exposeRef.value?.subComponents;
  exposeInfo.value = [
    root?.classList.contains('u-tree-select') ? 'root' : 'none',
    parts?.popover ? 'popover' : 'none',
    parts?.drawer ? 'drawer' : 'none',
    parts?.tree ? 'tree' : 'none',
  ].join('|');
};

const focusExpose = (): void => {
  exposeRef.value?.focus();
};

const openExpose = (): void => {
  exposeRef.value?.open();
};

const closeExpose = (): void => {
  exposeRef.value?.close();
};

const clearExpose = (): void => {
  exposeRef.value?.clear();
};
</script>

<template>
  <div class="lab">
    <section id="ts-default-expand" class="lab-item">
      <UTreeSelect
        v-model="expandValue"
        :nodes="branchNodes"
        default-expand-all
        placeholder="默认展开"
        aria-label="默认展开"
      />
    </section>

    <section id="ts-controlled" class="lab-item">
      <div class="lab-actions">
        <button id="ts-toggle-expanded" class="lab-button" type="button" @click="toggleExpanded">
          更新展开
        </button>
      </div>
      <UTreeSelect
        v-model="controlledValue"
        :nodes="branchNodes"
        :expanded-keys="expandedKeys"
        placeholder="受控展开"
        aria-label="受控展开"
      />
    </section>

    <section id="ts-unknown" class="lab-item">
      <UTreeSelect
        v-model="unknownValue"
        :nodes="teamNodes"
        multiple
        checkable
        show-checked-strategy="parent"
        :default-expanded-keys="['team']"
        placeholder="未知值"
        aria-label="未知值"
      />
    </section>

    <section id="ts-filter-method" class="lab-item">
      <UTreeSelect
        v-model="filterValue"
        :nodes="filterNodes"
        searchable
        :filter-method="customFilter"
        :default-expanded-keys="['group']"
        placeholder="自定义搜索"
        aria-label="自定义搜索"
      />
    </section>

    <section id="ts-expose" class="lab-item">
      <div class="lab-actions">
        <button id="ts-expose-read" class="lab-button" type="button" @click="readExpose">
          读取实例
        </button>
        <button id="ts-expose-focus" class="lab-button" type="button" @click="focusExpose">
          聚焦
        </button>
        <button id="ts-expose-open" class="lab-button" type="button" @click="openExpose">
          打开
        </button>
        <button id="ts-expose-close" class="lab-button" type="button" @click="closeExpose">
          关闭
        </button>
        <button id="ts-expose-clear" class="lab-button" type="button" @click="clearExpose">
          清空
        </button>
      </div>
      <UTreeSelect
        ref="exposeRef"
        v-model="exposeValue"
        :nodes="branchNodes"
        placeholder="实例接口"
        aria-label="实例接口"
      />
      <p id="ts-expose-info" class="lab-info">{{ exposeInfo }}</p>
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

.lab-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.lab-button {
  min-height: var(--uilo-control-height-sm);
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
  font: inherit;
}

.lab-info {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
