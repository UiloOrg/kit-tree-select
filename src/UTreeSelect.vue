<script lang="ts">
/**
 * 树形选择节点。
 * @en Tree select node.
 */
export interface TreeSelectNode extends TreeNode {
  /**
   * 是否可选择；为 false 的分支节点点击时仅展开。
   * @en Whether selectable; false branch nodes only expand on click.
   */
  selectable?: boolean;
}

/**
 * 节点字段映射。
 * @en Node field mapping.
 */
export interface TreeSelectFieldNames {
  /**
   * 键字段名。
   * @default 'key'
   * @defaultEn 'key'
   * @en Key field name.
   */
  key?: string;
  /**
   * 显示文本字段名。
   * @default 'label'
   * @defaultEn 'label'
   * @en Label field name.
   */
  label?: string;
  /**
   * 子节点字段名。
   * @default 'children'
   * @defaultEn 'children'
   * @en Children field name.
   */
  children?: string;
  /**
   * 禁用字段名。
   * @default 'disabled'
   * @defaultEn 'disabled'
   * @en Disabled field name.
   */
  disabled?: string;
  /**
   * 可选择字段名。
   * @default 'selectable'
   * @defaultEn 'selectable'
   * @en Selectable field name.
   */
  selectable?: string;
  /**
   * 图标字段名。
   * @default 'icon'
   * @defaultEn 'icon'
   * @en Icon field name.
   */
  icon?: string;
}

/**
 * 树形选择输入节点；使用 fieldNames 时可省略标准字段。
 * @en Input node; standard fields may be omitted when fieldNames is used.
 */
export type TreeSelectInputNode = TreeSelectNode | Record<string, unknown>;

/**
 * 内部气泡配置。
 * @en Internal popover configuration.
 */
export interface TreeSelectPopoverPart {
  props?: Partial<PopoverProps>;
  events?: EventHandlers<PopoverEmits>;
  slots?: {
    title?: PopoverSlots['title'];
  };
}

/**
 * 内部抽屉配置。
 * @en Internal drawer configuration.
 */
export interface TreeSelectDrawerPart {
  props?: Partial<MobileDrawerProps>;
  events?: EventHandlers<DrawerEmits>;
  slots?: {
    header?: DrawerSlots['header'];
  };
}

/**
 * 内部标签配置。
 * @en Internal tag configuration.
 */
export interface TreeSelectTagPart {
  props?: Partial<TagProps>;
  events?: EventHandlers<TagEmits>;
}

/**
 * 内部树配置。
 * @en Internal tree configuration.
 */
export interface TreeSelectTreePart {
  props?: Partial<TreeProps>;
  events?: EventHandlers<TreeEmits>;
  slots?: {
    node?: TreeSlots['node'];
    empty?: TreeSlots['empty'];
  };
}

/**
 * 内部组件配置。
 * @en Internal component configuration.
 */
export interface SubComponents {
  popover?: TreeSelectPopoverPart;
  drawer?: TreeSelectDrawerPart;
  tree?: TreeSelectTreePart;
  tag?: TreeSelectTagPart;
}

/** 树形选择属性。 */
export interface Props {
  /** 双向绑定值；多选为数组。 */
  modelValue?: string | string[];
  /** 根节点。 */
  nodes: TreeSelectInputNode[];
  /**
   * 节点字段映射；用于对接 id/title/items 等自定义结构。
   * @default {}
   * @defaultEn {}
   * @en Node field mapping for custom data such as id/title/items.
   */
  fieldNames?: TreeSelectFieldNames;
  /** 是否多选。 */
  multiple?: boolean;
  /**
   * 多选最少选择数量；0 表示不限制，移动端确认时校验。
   * @default 0
   * @defaultEn 0
   * @en Minimum selected count for multiple mode; 0 means no limit, checked on mobile confirm.
   */
  min?: number;
  /**
   * 多选最多选择数量；0 表示不限制，超出时忽略本次选择。
   * @default 0
   * @defaultEn 0
   * @en Maximum selected count for multiple mode; 0 means no limit, selections beyond it are ignored.
   */
  max?: number;
  /** 是否显示复选框；仅多选时生效。 */
  checkable?: boolean;
  /** 勾选不联动父子节点。 */
  checkStrictly?: boolean;
  /** 勾选结果策略。 */
  showCheckedStrategy?: 'all' | 'parent' | 'child';
  /** 占位文案。 */
  placeholder?: string;
  /** 面板标题。 */
  title?: string;
  /** 尺寸档位。 */
  size?: 'sm' | 'md' | 'lg';
  /** 是否禁用。 */
  disabled?: boolean;
  /**
   * 是否只读；可聚焦但不可打开面板或修改值。
   * @default false
   * @defaultEn false
   * @en Whether read-only; focusable but cannot open the panel or change the value.
   */
  readOnly?: boolean;
  /** 错误态。 */
  invalid?: boolean;
  /** 是否必填（ARIA）。 */
  required?: boolean;
  /** 是否可清除。 */
  clearable?: boolean;
  /** 受控加载状态。 */
  loading?: boolean;
  /** 是否可搜索。 */
  searchable?: boolean;
  /** 自定义搜索匹配。 */
  filterMethod?: (query: string, node: TreeSelectNode) => boolean;
  /** 折叠标签时展示数量；大于 0 时自动折叠。 */
  maxTagCount?: number;
  /** 是否折叠超出数量的标签；保留兼容，maxTagCount 大于 0 时自动生效。 */
  collapseTags?: boolean;
  /** 是否在触发器中显示完整路径。 */
  showPath?: boolean;
  /** 路径分隔符。 */
  pathSeparator?: string;
  /** 空数据文案。 */
  emptyText?: string;
  /** 无匹配文案。 */
  noMatchText?: string;
  /** 默认展开全部节点。 */
  defaultExpandAll?: boolean;
  /** 默认展开的节点键。 */
  defaultExpandedKeys?: string[];
  /** 展开的节点键；传入时受控。 */
  expandedKeys?: string[];
  /** 面板出现方式。 */
  mobileMode?: 'auto' | 'popover' | 'sheet';
  /**
   * 移动端树布局：auto 按深度选择，columns 为左分类右选项双栏。
   * @default 'auto'
   */
  mobileLayout?: 'auto' | 'tree' | 'drill' | 'columns';
  /** 树的移动端导航方式；保留兼容，建议使用 mobileLayout。 */
  treeMode?: 'auto' | 'tree' | 'drill';
  /**
   * 移动端是否显示底部确认；关闭后点选即提交，多选仍保留取消。
   * @default true
   * @defaultEn true
   * @en Whether to show the mobile confirm action; selection commits on tap when disabled, and multiple mode keeps cancel.
   */
  needConfirm?: boolean;
  /**
   * 受控的面板打开状态；传入时使用 v-model:open 控制。
   * @en Controlled panel open state; use v-model:open when provided.
   */
  open?: boolean;
  /**
   * 默认是否打开面板；仅在 open 未传入时生效。
   * @default false
   * @defaultEn false
   * @en Whether the panel is open by default; used when open is not provided.
   */
  defaultOpen?: boolean;
  /** 面板首选方向。 */
  placement?: 'bottom' | 'top';
  /** 空间不足时自动翻转。 */
  adaptive?: boolean;
  /** 原生 id。 */
  id?: string;
  /** 原生 name；提交时写入隐藏 input。 */
  name?: string;
  /** 无可见标签时的可访问名称。 */
  ariaLabel?: string;
  /** 关联可见标签的 id。 */
  ariaLabelledby?: string;
  /** 关联提示或错误文本的 id。 */
  ariaDescribedby?: string;
  /**
   * 内部组件配置。
   * @en Internal component configuration.
   */
  subComponents?: SubComponents;
}

/** 树形选择事件。 */
export interface Emits {
  'update:modelValue': [value: string | string[]];
  change: [value: string | string[]];
  select: [key: string, node?: TreeSelectNode];
  'update:expandedKeys': [keys: string[]];
  expand: [keys: string[], node?: TreeSelectNode];
  'check-change': [keys: string[], node?: TreeSelectNode];
  search: [query: string];
  clear: [];
  removeTag: [key: string];
  visibleChange: [visible: boolean];
  /**
   * 面板打开状态变化。
   * @en Emitted when the panel open state changes.
   */
  'update:open': [open: boolean];
  /**
   * 触发器获得焦点。
   * @en Emitted when the trigger receives focus.
   */
  focus: [];
  /**
   * 触发器失去焦点。
   * @en Emitted when the trigger loses focus.
   */
  blur: [event: FocusEvent];
}

/** 树形选择插槽。 */
export interface Slots {
  /** 自定义节点内容。 */
  node: (scope: {
    node: TreeSelectNode;
    depth: number;
    expanded: boolean;
    selected: boolean;
    checked: boolean;
  }) => unknown;
  /** 触发器左侧内容。 */
  prefix: () => unknown;
  /** 触发器右侧内容。 */
  suffix: () => unknown;
  /** 空状态。 */
  empty: () => unknown;
  /**
   * 面板底部操作区；桌面与移动端都会渲染。
   * @en Panel footer; rendered on desktop and mobile.
   */
  footer: () => unknown;
  /**
   * 自定义多选标签；替换默认标签内容。
   * @en Custom multi-select tag; replaces the default tag content.
   */
  tag: (scope: { value: string; label: string; disabled: boolean; remove: () => void }) => unknown;
  /**
   * 折叠标签时自定义剩余数量展示。
   * @en Custom overflow tag count.
   */
  maxTagPlaceholder: (scope: { count: number }) => unknown;
  /**
   * 加载中内容。
   * @en Loading content.
   */
  loading: () => unknown;
  /**
   * 内部气泡标题。
   * @en Internal popover title.
   */
  'sub-component-popover-title'?: () => unknown;
  /**
   * 内部抽屉头部。
   * @en Internal drawer header.
   */
  'sub-component-drawer-header'?: () => unknown;
}

/** 树形选择暴露。 */
export interface Expose {
  root: HTMLElement | null;
  subComponents: {
    popover: PopoverExpose | null;
    drawer: DrawerExpose | null;
    tree: TreeExpose | null;
  };
  focus: () => void;
  open: () => void;
  close: () => void;
  clear: () => void;
}
</script>

<script setup lang="ts">
import { useComponentProps, useComponentSize, useInputMode, useUiloLocale } from '@uilo/kit-config';
import { UDrawerActions, UDrawerMobile, useMobileDrawer } from '@uilo/kit-drawer';
import { UPopover } from '@uilo/kit-popover';
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';
import { UTag } from '@uilo/kit-tag';
import { UTree } from '@uilo/kit-tree';
import { useId } from '@uilo/kit-use-id';
import { computed, nextTick, ref, watch } from 'vue';

import {
  collectExpandableKeys,
  filterTree,
  flattenTree,
  normalizeTreeSelectNodes,
  rawCheckedToValues,
  resolveTreeSelectFieldNames,
  valuesToRawChecked,
} from './tree-select-helpers';

import type { DrawerEmits, DrawerExpose, DrawerSlots, MobileDrawerProps } from '@uilo/kit-drawer';
import type { PopoverEmits, PopoverExpose, PopoverProps, PopoverSlots } from '@uilo/kit-popover';
import type { EventHandlers } from '@uilo/kit-sub-components';
import type { TagEmits, TagProps } from '@uilo/kit-tag';
import type { TreeEmits, TreeExpose, TreeNode, TreeProps, TreeSlots } from '@uilo/kit-tree';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  nodes: () => [],
  fieldNames: () => ({}),
  multiple: false,
  min: 0,
  max: 0,
  checkable: false,
  checkStrictly: false,
  showCheckedStrategy: 'child',
  size: 'md',
  placeholder: '',
  title: '',
  disabled: false,
  readOnly: false,
  invalid: false,
  required: false,
  clearable: false,
  loading: false,
  searchable: false,
  filterMethod: undefined,
  maxTagCount: 0,
  collapseTags: false,
  showPath: false,
  pathSeparator: '/',
  emptyText: '',
  noMatchText: '',
  defaultExpandAll: false,
  defaultExpandedKeys: () => [],
  expandedKeys: undefined,
  mobileMode: undefined,
  mobileLayout: 'auto',
  treeMode: 'auto',
  needConfirm: true,
  open: undefined,
  defaultOpen: false,
  placement: 'bottom',
  adaptive: true,
  id: '',
  name: '',
  ariaLabel: '',
  ariaLabelledby: '',
  ariaDescribedby: '',
  subComponents: () => ({}),
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UTreeSelect', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'UTreeSelect');
const { locale } = useUiloLocale();
const inputMode = useInputMode();

const resolvedFieldNames = computed(() => resolveTreeSelectFieldNames(props.fieldNames));
const normalizedNodes = computed(() =>
  normalizeTreeSelectNodes(props.nodes, resolvedFieldNames.value),
);

const rootEl = ref<HTMLElement | null>(null);
const popoverRef = ref<PopoverExpose | null>(null);
const drawerRef = ref<DrawerExpose | null>(null);
const treeRef = ref<TreeExpose | null>(null);
const panelId = useId('u-tree-select-panel');
const searchEl = ref<HTMLInputElement | null>(null);

const innerOpen = ref(props.defaultOpen);
const query = ref('');
const drillPath = ref<string[]>([]);
const innerValue = ref<string | string[]>(props.multiple ? [] : '');
const innerExpanded = ref<string[]>(
  props.defaultExpandAll
    ? collectExpandableKeys(normalizedNodes.value)
    : [...props.defaultExpandedKeys],
);
const innerChecked = ref<string[]>([]);
const pendingValue = ref<string[]>([]);
const pendingChecked = ref<string[]>([]);
let internalUpdate = false;

const panelOpen = computed(() => props.open ?? innerOpen.value);
const setOpen = (value: boolean): void => {
  if (props.open === undefined) innerOpen.value = value;
  emit('update:open', value);
};
const { isSheet, sheetOpen, popoverOpen } = useMobileDrawer({
  open: () => panelOpen.value,
  mode: () => props.mobileMode,
});
const isCheckable = computed(() => props.multiple && props.checkable);
const isLocked = computed(() => props.disabled || props.readOnly);
const usesDraft = computed(() => isSheet.value && props.needConfirm);
const currentValue = computed<string | string[]>(() =>
  props.modelValue === undefined ? innerValue.value : props.modelValue,
);
const values = computed<string[]>(() => {
  const value = currentValue.value;
  if (Array.isArray(value)) return value;
  return value ? [value] : [];
});
const nodeInfos = computed(() => flattenTree(normalizedNodes.value));
const nodeMap = computed(
  () => new Map(nodeInfos.value.map((info) => [info.node.key, info] as const)),
);
const maxDepth = computed(() =>
  nodeInfos.value.reduce((max, info) => Math.max(max, info.depth), 0),
);
const treeLayout = computed(() =>
  props.mobileLayout !== 'auto'
    ? props.mobileLayout
    : props.treeMode === 'drill'
      ? 'drill'
      : props.treeMode === 'tree'
        ? 'tree'
        : 'auto',
);
const hasBranchNodes = computed(() =>
  normalizedNodes.value.some((node) => Boolean(node.children?.length)),
);
const columnsEnabled = computed(
  () =>
    isSheet.value &&
    !query.value.trim() &&
    hasBranchNodes.value &&
    (treeLayout.value === 'columns' || (treeLayout.value === 'auto' && maxDepth.value <= 2)),
);
const drillEnabled = computed(
  () =>
    isSheet.value &&
    !columnsEnabled.value &&
    (treeLayout.value === 'drill' || (treeLayout.value === 'auto' && maxDepth.value > 2)),
);
const activeNavKey = ref('');
const navNodes = computed(() => normalizedNodes.value);
const activeNavNode = computed(
  () => navNodes.value.find((node) => node.key === activeNavKey.value) ?? navNodes.value[0],
);

const resolvedExpanded = computed(() => props.expandedKeys ?? innerExpanded.value);
const matchedNodes = computed(() => {
  const keyword = query.value.trim();
  if (!keyword) return normalizedNodes.value;
  return filterTree(normalizedNodes.value, keyword, (node, value) =>
    props.filterMethod
      ? props.filterMethod(value, node)
      : node.label.toLowerCase().includes(value.toLowerCase()),
  );
});
const searchExpanded = computed(() => collectExpandableKeys(matchedNodes.value));
const panelExpanded = computed(() =>
  query.value.trim() ? searchExpanded.value : resolvedExpanded.value,
);
const drillNode = computed(() => {
  const key = drillPath.value.at(-1);
  return key ? nodeMap.value.get(key)?.node : undefined;
});
const panelNodes = computed(() => {
  if (query.value.trim()) return matchedNodes.value;
  if (columnsEnabled.value) {
    const active = activeNavNode.value;
    if (!active) return [];
    return active.children?.length ? active.children : [active];
  }
  if (drillEnabled.value && drillPath.value.length) return drillNode.value?.children ?? [];
  return normalizedNodes.value;
});
const panelDepthOffset = computed(() => {
  if (query.value.trim()) return 0;
  if (columnsEnabled.value) return 1;
  return drillEnabled.value ? drillPath.value.length : 0;
});
const breadcrumb = computed(() =>
  drillPath.value.flatMap((key) => {
    const info = nodeMap.value.get(key);
    return info ? [info.node] : [];
  }),
);
const noMatches = computed(() => Boolean(query.value.trim()) && panelNodes.value.length === 0);
const activeChecked = computed(() =>
  usesDraft.value && panelOpen.value && isCheckable.value
    ? pendingChecked.value
    : innerChecked.value,
);
const activeValues = computed(() =>
  usesDraft.value && panelOpen.value && props.multiple ? pendingValue.value : values.value,
);
const selectedKeys = computed(() => (props.multiple ? activeValues.value : []));
const selectedKey = computed(() => (props.multiple ? '' : (values.value[0] ?? '')));

const labelOf = (key: string): string => {
  const info = nodeMap.value.get(key);
  if (!info) return key;
  return props.showPath
    ? info.path.map((node) => node.label).join(props.pathSeparator)
    : info.node.label;
};
const selectedItems = computed(() =>
  activeValues.value.map((value) => ({ value, label: labelOf(value) })),
);
const shownItems = computed(() => {
  if (props.maxTagCount <= 0) return selectedItems.value;
  return selectedItems.value.slice(0, props.maxTagCount);
});
const hiddenCount = computed(() => selectedItems.value.length - shownItems.value.length);
const pendingResolved = computed<string[]>(() => {
  if (!props.multiple) return values.value;
  if (isCheckable.value) {
    return rawCheckedToValues(pendingChecked.value, nodeMap.value, normalizedNodes.value, {
      strategy: props.showCheckedStrategy,
      strict: props.checkStrictly,
    });
  }
  return pendingValue.value;
});
const canConfirm = computed(() => {
  const count = pendingResolved.value.length;
  if (props.min > 0 && count < props.min) return false;
  if (props.max > 0 && count > props.max) return false;
  return true;
});
const exceedsMax = (next: string[]): boolean => props.max > 0 && next.length > props.max;
const panelTitle = computed(() => props.title || props.placeholder);

const emitValue = (value: string | string[]): void => {
  emit('update:modelValue', value);
  emit('change', value);
};
const setValue = (value: string | string[]): void => {
  if (props.modelValue === undefined) innerValue.value = value;
  emitValue(value);
};
const toRawChecked = (value: string | string[]): string[] =>
  valuesToRawChecked(Array.isArray(value) ? value : value ? [value] : [], nodeMap.value);
const setChecked = (raw: string[]): void => {
  internalUpdate = true;
  innerChecked.value = raw;
  setValue(
    rawCheckedToValues(raw, nodeMap.value, normalizedNodes.value, {
      strategy: props.showCheckedStrategy,
      strict: props.checkStrictly,
    }),
  );
  void nextTick(() => {
    internalUpdate = false;
  });
};

watch(
  () => props.expandedKeys,
  (value) => {
    if (value !== undefined) innerExpanded.value = [...value];
  },
  { deep: true },
);
watch(
  () => props.modelValue,
  (value) => {
    if (internalUpdate || value === undefined) return;
    if (isCheckable.value) innerChecked.value = toRawChecked(value);
  },
  { deep: true, immediate: true },
);
watch(panelOpen, (value) => {
  emit('visibleChange', value);
  if (!value) {
    query.value = '';
    drillPath.value = [];
  }
});

const resolveOpenPosition = (): { navKey: string; path: string[] } => {
  const key = values.value[0] ?? innerChecked.value[0] ?? '';
  const info = key ? nodeMap.value.get(key) : undefined;
  return {
    navKey: info?.path[0]?.key ?? normalizedNodes.value[0]?.key ?? '',
    path: drillEnabled.value ? (info?.path.slice(0, -1).map((node) => node.key) ?? []) : [],
  };
};

const openPanel = (): void => {
  if (isLocked.value || panelOpen.value) return;
  setOpen(true);
  pendingValue.value = [...values.value];
  pendingChecked.value = [...innerChecked.value];
  const position = resolveOpenPosition();
  activeNavKey.value = position.navKey;
  drillPath.value = position.path;
};
const close = (): void => {
  setOpen(false);
};
const toggle = (): void => {
  if (panelOpen.value) close();
  else openPanel();
};
const clear = (): void => {
  if (isLocked.value) return;
  setValue(props.multiple ? [] : '');
  if (isCheckable.value) innerChecked.value = [];
  emit('clear');
};
const removeTag = (key: string): void => {
  if (isLocked.value) return;
  emit('removeTag', key);
  const next = values.value.filter((value) => value !== key);
  setValue(props.multiple ? next : '');
  if (isCheckable.value) innerChecked.value = toRawChecked(next);
};

const onExpanded = (keys: string[]): void => {
  if (props.expandedKeys === undefined) innerExpanded.value = keys;
  emit('update:expandedKeys', keys);
  const node = keys.length ? nodeMap.value.get(keys.at(-1) ?? '')?.node : undefined;
  emit('expand', keys, node);
};
const onSelectedKey = (key: string): void => {
  if (props.multiple) return;
  setValue(key);
};
const onSelectedKeys = (keys: string[]): void => {
  if (!props.multiple || isCheckable.value) return;
  if (exceedsMax(keys)) return;
  if (usesDraft.value && panelOpen.value) pendingValue.value = keys;
  else setValue(keys);
};
const onCheckedKeys = (keys: string[]): void => {
  if (!isCheckable.value) return;
  const nextValues = rawCheckedToValues(keys, nodeMap.value, normalizedNodes.value, {
    strategy: props.showCheckedStrategy,
    strict: props.checkStrictly,
  });
  if (exceedsMax(nextValues)) return;
  if (usesDraft.value && panelOpen.value) pendingChecked.value = keys;
  else setChecked(keys);
};
const onCheckChange = (keys: string[], node: TreeNode): void => {
  emit('check-change', keys, node as TreeSelectNode);
};
const onSelect = (key: string): void => {
  const node = nodeMap.value.get(key)?.node;
  emit('select', key, node);
  if (isCheckable.value) return;
  if (drillEnabled.value && node?.children?.length && !query.value.trim()) {
    drillPath.value = [...drillPath.value, key];
    return;
  }
  if (props.multiple) return;
  close();
};
const drillTo = (index: number): void => {
  drillPath.value = drillPath.value.slice(0, index);
};
const drillBack = (): void => {
  drillPath.value = drillPath.value.slice(0, -1);
};
const confirm = (): void => {
  if (!canConfirm.value) return;
  if (isCheckable.value) setChecked(pendingChecked.value);
  else if (props.multiple) setValue(pendingValue.value);
  close();
};
const cancel = (): void => {
  close();
};

const treeProps = computed<Partial<TreeProps>>(() => {
  const own: Partial<TreeProps> = {
    nodes: panelNodes.value,
    expandedKeys: panelExpanded.value,
    selectedKey: selectedKey.value,
    selectedKeys: props.multiple && !isCheckable.value ? selectedKeys.value : undefined,
    multiple: props.multiple && !isCheckable.value,
    checkable: isCheckable.value,
    checkedKeys: isCheckable.value ? activeChecked.value : undefined,
    checkStrictly: props.checkStrictly,
    checkOnSelect: isCheckable.value,
    depthOffset: panelDepthOffset.value,
    indentOffset: panelDepthOffset.value,
    emptyText: noMatches.value
      ? props.noMatchText || props.emptyText || locale.value.common.empty
      : props.emptyText,
    label: props.ariaLabel || panelTitle.value,
  };
  return mergeSubProps(props.subComponents?.tree?.props ?? {}, own);
});
const treeEvents = computed(() =>
  mergeSubEvents(props.subComponents?.tree?.events, {
    'update:expandedKeys': onExpanded,
    'update:selectedKey': onSelectedKey,
    'update:selectedKeys': onSelectedKeys,
    'update:checkedKeys': onCheckedKeys,
    'check-change': onCheckChange,
    select: onSelect,
  }),
);
const tagProps = computed<Partial<TagProps>>(() =>
  mergeSubProps(props.subComponents?.tag?.props ?? {}, {
    size: inputMode.value.coarsePointer ? 'md' : 'sm',
    closable: !isLocked.value,
  }),
);
const tagEvents = computed(() =>
  mergeSubEvents(props.subComponents?.tag?.events, {
    close: () => undefined,
  }),
);
const popoverProps = computed<Partial<PopoverProps>>(() =>
  mergeSubProps(props.subComponents?.popover?.props ?? {}, {
    open: popoverOpen.value,
    placement: props.placement === 'top' ? 'top' : 'bottom',
    trigger: 'click',
    label: panelTitle.value,
  }),
);
const popoverEvents = computed(() =>
  mergeSubEvents(props.subComponents?.popover?.events, {
    'update:open': (value: boolean) => {
      setOpen(value);
    },
  }),
);
const drawerProps = computed<MobileDrawerProps>(
  () =>
    mergeSubProps(props.subComponents?.drawer?.props ?? {}, {
      open: sheetOpen.value,
      title: panelTitle.value,
    }) as MobileDrawerProps,
);
const drawerEvents = computed(() =>
  mergeSubEvents(props.subComponents?.drawer?.events, {
    'update:open': (value: boolean) => {
      setOpen(value);
    },
  }),
);
const popoverTitleSlot = computed(() => props.subComponents?.popover?.slots?.title);
const drawerHeaderSlot = computed(() => props.subComponents?.drawer?.slots?.header);

const onKeydown = (event: KeyboardEvent): void => {
  if (isLocked.value) return;
  if (event.key === 'Escape' && panelOpen.value) {
    event.preventDefault();
    close();
    return;
  }
  if (event.key !== 'Enter' && event.key !== ' ' && event.key !== 'ArrowDown') return;
  event.preventDefault();
  openPanel();
};

const focus = (): void => rootEl.value?.focus();

defineExpose({
  get root(): HTMLElement | null {
    return rootEl.value;
  },
  get subComponents() {
    return { popover: popoverRef.value, drawer: drawerRef.value, tree: treeRef.value };
  },
  focus,
  open: openPanel,
  close,
  clear,
});
</script>

<template>
  <div class="u-tree-select__host">
    <UPopover ref="popoverRef" v-bind="popoverProps" v-on="popoverEvents">
      <template v-if="$slots['sub-component-popover-title'] || popoverTitleSlot" #title>
        <slot name="sub-component-popover-title">
          <component :is="popoverTitleSlot" />
        </slot>
      </template>
      <div
        :id="id || undefined"
        ref="rootEl"
        class="u-tree-select"
        :class="[
          `u-tree-select--${resolvedSize}`,
          {
            'is-disabled': disabled,
            'is-invalid': invalid,
            'is-open': panelOpen,
            'is-multiple': multiple,
            'is-readonly': readOnly,
          },
        ]"
        :tabindex="disabled ? undefined : 0"
        role="combobox"
        :aria-expanded="panelOpen"
        :aria-controls="panelId"
        aria-haspopup="tree"
        :aria-label="ariaLabel || undefined"
        :aria-labelledby="ariaLabelledby || undefined"
        :aria-describedby="ariaDescribedby || undefined"
        :aria-invalid="invalid ? 'true' : undefined"
        :aria-required="required ? 'true' : undefined"
        :aria-disabled="disabled ? 'true' : undefined"
        :aria-readonly="readOnly ? 'true' : undefined"
        @click.stop="isLocked ? undefined : toggle()"
        @keydown="onKeydown"
        @focus="emit('focus')"
        @blur="emit('blur', $event)"
      >
        <span v-if="$slots.prefix" class="u-tree-select__prefix"><slot name="prefix" /></span>
        <span v-if="multiple" class="u-tree-select__values">
          <template v-for="item in shownItems" :key="item.value">
            <slot
              name="tag"
              :value="item.value"
              :label="item.label"
              :disabled="isLocked"
              :remove="() => removeTag(item.value)"
            >
              <UTag v-bind="tagProps" v-on="tagEvents" @close="removeTag(item.value)">
                {{ item.label }}
              </UTag>
            </slot>
          </template>
          <span v-if="hiddenCount > 0" class="u-tree-select__more">
            <slot name="maxTagPlaceholder" :count="hiddenCount">+{{ hiddenCount }}</slot>
          </span>
          <span v-if="!selectedItems.length" class="u-tree-select__placeholder">{{
            placeholder
          }}</span>
        </span>
        <span v-else class="u-tree-select__value">
          {{ selectedItems[0]?.label || placeholder }}
        </span>
        <span v-if="$slots.suffix" class="u-tree-select__suffix"><slot name="suffix" /></span>
        <button
          v-if="clearable && selectedItems.length && !isLocked"
          type="button"
          class="u-tree-select__clear"
          :aria-label="locale.common.clear"
          @click.stop="clear"
        >
          ×
        </button>
        <span class="u-tree-select__arrow" aria-hidden="true" />
        <template v-if="name">
          <input v-for="value in values" :key="value" type="hidden" :name="name" :value="value" />
        </template>
      </div>

      <template #content>
        <div :id="panelId" class="u-tree-select__panel">
          <input
            v-if="searchable"
            ref="searchEl"
            v-model="query"
            class="u-tree-select__search"
            type="search"
            :placeholder="placeholder"
            :aria-label="ariaLabel || placeholder"
            @input="emit('search', query)"
          />
          <div v-if="loading" class="u-tree-select__loading" role="status">
            <slot name="loading">{{ locale.common.loading }}</slot>
          </div>
          <div v-if="drillEnabled && !query && breadcrumb.length" class="u-tree-select__breadcrumb">
            <button
              type="button"
              class="u-tree-select__back"
              :aria-label="locale.common.back"
              @click="drillBack"
            >
              ←
            </button>
            <button
              v-for="(item, index) in breadcrumb"
              :key="item.key"
              type="button"
              class="u-tree-select__crumb"
              @click="drillTo(index)"
            >
              {{ item.label }}
            </button>
          </div>
          <div
            class="u-tree-select__body"
            :class="{ 'is-columns': columnsEnabled }"
            :data-uilo-mobile-only="columnsEnabled ? 'true' : undefined"
          >
            <div v-if="columnsEnabled" class="u-tree-select__nav" role="tablist">
              <button
                v-for="node in navNodes"
                :key="node.key"
                type="button"
                role="tab"
                class="u-tree-select__nav-item"
                :class="{ 'is-active': activeNavNode?.key === node.key }"
                :aria-selected="activeNavNode?.key === node.key"
                :disabled="node.disabled"
                @click="activeNavKey = node.key"
              >
                {{ node.label }}
              </button>
            </div>
            <div class="u-tree-select__content">
              <UTree ref="treeRef" v-bind="treeProps" v-on="treeEvents">
                <template #node="scope">
                  <slot name="node" v-bind="scope">
                    <span class="u-tree-select__node-label">{{ scope.node.label }}</span>
                    <span v-if="scope.selected" class="u-tree-select__check" aria-hidden="true"
                      >✓</span
                    >
                  </slot>
                </template>
                <template #empty>
                  <slot name="empty">{{ noMatches ? noMatchText || emptyText : emptyText }}</slot>
                </template>
              </UTree>
            </div>
          </div>
          <div v-if="$slots.footer" class="u-tree-select__footer">
            <slot name="footer" />
          </div>
        </div>
      </template>
    </UPopover>
  </div>

  <UDrawerMobile v-if="isSheet" ref="drawerRef" v-bind="drawerProps" v-on="drawerEvents">
    <template v-if="$slots['sub-component-drawer-header'] || drawerHeaderSlot" #header>
      <slot name="sub-component-drawer-header">
        <component :is="drawerHeaderSlot" />
      </slot>
    </template>
    <div :id="panelId" class="u-tree-select__panel" data-uilo-mobile-only="true">
      <input
        v-if="searchable"
        ref="searchEl"
        v-model="query"
        class="u-tree-select__search"
        type="search"
        :placeholder="placeholder"
        :aria-label="ariaLabel || placeholder"
        @input="emit('search', query)"
      />
      <div v-if="loading" class="u-tree-select__loading" role="status">
        <slot name="loading">{{ locale.common.loading }}</slot>
      </div>
      <div v-if="drillEnabled && !query && breadcrumb.length" class="u-tree-select__breadcrumb">
        <button
          type="button"
          class="u-tree-select__back"
          :aria-label="locale.common.back"
          @click="drillBack"
        >
          ←
        </button>
        <button
          v-for="(item, index) in breadcrumb"
          :key="item.key"
          type="button"
          class="u-tree-select__crumb"
          @click="drillTo(index)"
        >
          {{ item.label }}
        </button>
      </div>
      <div
        class="u-tree-select__body"
        :class="{ 'is-columns': columnsEnabled }"
        :data-uilo-mobile-only="columnsEnabled ? 'true' : undefined"
      >
        <div v-if="columnsEnabled" class="u-tree-select__nav" role="tablist">
          <button
            v-for="node in navNodes"
            :key="node.key"
            type="button"
            role="tab"
            class="u-tree-select__nav-item"
            :class="{ 'is-active': activeNavNode?.key === node.key }"
            :aria-selected="activeNavNode?.key === node.key"
            :disabled="node.disabled"
            @click="activeNavKey = node.key"
          >
            {{ node.label }}
          </button>
        </div>
        <div class="u-tree-select__content">
          <UTree ref="treeRef" v-bind="treeProps" v-on="treeEvents">
            <template #node="scope">
              <slot name="node" v-bind="scope">
                <span class="u-tree-select__node-label">{{ scope.node.label }}</span>
                <span v-if="scope.selected" class="u-tree-select__check" aria-hidden="true">✓</span>
              </slot>
            </template>
            <template #empty>
              <slot name="empty">{{ noMatches ? noMatchText || emptyText : emptyText }}</slot>
            </template>
          </UTree>
        </div>
      </div>
    </div>
    <template v-if="isSheet" #footer>
      <slot v-if="$slots.footer" name="footer" />
      <UDrawerActions
        v-else
        :show-confirm="multiple && needConfirm"
        :confirm-disabled="!canConfirm"
        @cancel="cancel"
        @confirm="confirm"
      />
    </template>
  </UDrawerMobile>
</template>

<style scoped>
.u-tree-select__host {
  width: 100%;
}

.u-tree-select__host :deep(.u-popover__trigger) {
  display: flex;
  width: 100%;
}

.u-tree-select {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  width: 100%;
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
}

@media (hover: hover) and (pointer: fine) {
  .u-tree-select:hover:not(.is-disabled) {
    border-color: var(--uilo-color-border-strong);
  }
}

.u-tree-select:focus-visible,
.u-tree-select.is-open {
  border-color: var(--uilo-color-border-strong);
}

.u-tree-select.is-invalid {
  border-color: var(--uilo-color-state-danger);
}

.u-tree-select.is-disabled {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
  cursor: not-allowed;
}

.u-tree-select--sm {
  min-height: max(var(--uilo-control-height-sm), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-2);
  font-size: var(--uilo-font-size-input-sm);
}

.u-tree-select--md {
  min-height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  font-size: var(--uilo-font-size-input-md);
}

.u-tree-select--lg {
  min-height: max(var(--uilo-control-height-lg), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-4);
  font-size: var(--uilo-font-size-input-lg);
}

.u-tree-select__values {
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-1);
  min-width: 0;
}

.u-tree-select__value {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u-tree-select__placeholder {
  color: var(--uilo-color-text-muted);
}

.u-tree-select__more {
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}

.u-tree-select.is-readonly {
  cursor: default;
}

.u-tree-select__loading {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.u-tree-select__footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--uilo-space-2);
}

.u-tree-select__prefix,
.u-tree-select__suffix {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  color: var(--uilo-color-text-muted);
}

.u-tree-select__clear {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: max(var(--uilo-size-16), var(--uilo-control-height-touch-min));
  height: max(var(--uilo-size-16), var(--uilo-control-height-touch-min));
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-full);
  background: transparent;
  color: var(--uilo-color-text-muted);
  cursor: pointer;
  font-size: var(--uilo-font-size-12);
}

.u-tree-select__arrow {
  flex-shrink: 0;
  width: var(--uilo-size-8);
  height: var(--uilo-size-8);
  border-right: var(--uilo-border-width-medium) solid var(--uilo-color-text-muted);
  border-bottom: var(--uilo-border-width-medium) solid var(--uilo-color-text-muted);
  transform: translateY(calc(-1 * var(--uilo-size-2))) rotate(45deg);
  pointer-events: none;
}

.u-tree-select.is-open .u-tree-select__arrow {
  transform: translateY(var(--uilo-pixel-offset)) rotate(225deg);
}

.u-tree-select__panel {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.u-tree-select__body {
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.u-tree-select__body.is-columns {
  flex-direction: row;
  height: min(55dvh, var(--uilo-size-480));
  overflow: hidden;
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}

.u-tree-select__nav {
  flex: 0 0 34%;
  min-width: 0;
  overflow-y: auto;
  background: var(--uilo-color-bg-subtle);
  border-right: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  overscroll-behavior: contain;
}

.u-tree-select__nav-item {
  width: 100%;
  min-height: var(--uilo-size-48);
  padding: var(--uilo-space-3);
  border: 0;
  background: transparent;
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font: inherit;
  font-size: var(--uilo-font-size-14);
  text-align: left;
}

.u-tree-select__nav-item.is-active {
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  border-inline-start: var(--uilo-border-width-strong) solid var(--uilo-color-action-primary);
  font-weight: var(--uilo-font-weight-medium);
}

.u-tree-select__nav-item:disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-tree-select__content {
  flex: 1;
  min-width: 0;
  overflow-y: auto;
  padding: var(--uilo-space-2);
  background: var(--uilo-color-bg-surface);
  overscroll-behavior: contain;
}

.u-tree-select__body.is-columns :deep(.u-tree__spacer) {
  width: 0;
}

.u-tree-select__body.is-columns :deep(.u-tree) {
  padding: 0;
}

.u-tree-select__body.is-columns :deep(.u-tree__label) {
  padding-inline: var(--uilo-space-2);
  font-weight: var(--uilo-font-weight-medium);
}

.u-tree-select__node-label {
  flex: 1;
  min-width: 0;
}

.u-tree-select__check {
  display: none;
  margin-inline-start: auto;
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-16);
}

.u-tree-select__body.is-columns .u-tree-select__check {
  display: inline-flex;
}

.u-tree-select__search {
  width: 100%;
  min-height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-input-md);
}

.u-tree-select__breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-1);
  font-size: var(--uilo-font-size-12);
}

.u-tree-select__back,
.u-tree-select__crumb {
  min-height: max(var(--uilo-size-24), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-2);
  border: 0;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font: inherit;
}

@media (pointer: coarse) {
  .u-tree-select__nav-item {
    min-height: var(--uilo-size-48);
    padding: var(--uilo-space-3) var(--uilo-space-3);
    font-size: var(--uilo-font-size-16);
  }
}

:global(html[data-uilo-touch] .u-tree-select__nav-item) {
  min-height: var(--uilo-size-48);
  padding: var(--uilo-space-3) var(--uilo-space-3);
  font-size: var(--uilo-font-size-16);
}

@media (hover: hover) and (pointer: fine) {
  .u-tree-select__back:hover,
  .u-tree-select__crumb:hover {
    background: var(--uilo-color-bg-subtle);
  }
}
</style>
