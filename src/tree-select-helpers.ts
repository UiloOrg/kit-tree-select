import type { TreeSelectFieldNames, TreeSelectInputNode, TreeSelectNode } from './UTreeSelect.vue';

/** 解析后的字段映射。 */
export interface ResolvedTreeSelectFieldNames {
  key: string;
  label: string;
  children: string;
  disabled: string;
  selectable: string;
  icon: string;
}

const pickFieldName = (value: string | undefined, fallback: string): string => value ?? fallback;

/** 解析字段映射；未指定时使用标准字段。 */
export const resolveTreeSelectFieldNames = (
  fieldNames?: TreeSelectFieldNames,
): ResolvedTreeSelectFieldNames => {
  const names = fieldNames ?? {};
  return {
    key: pickFieldName(names.key, 'key'),
    label: pickFieldName(names.label, 'label'),
    children: pickFieldName(names.children, 'children'),
    disabled: pickFieldName(names.disabled, 'disabled'),
    selectable: pickFieldName(names.selectable, 'selectable'),
    icon: pickFieldName(names.icon, 'icon'),
  };
};

const readString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;
const readBoolean = (value: unknown): boolean | undefined =>
  typeof value === 'boolean' ? value : undefined;

const normalizeChildren = (
  value: unknown,
  fieldNames: ResolvedTreeSelectFieldNames,
): TreeSelectNode[] | undefined => {
  if (!Array.isArray(value) || !value.length) return undefined;
  return normalizeTreeSelectNodes(value as TreeSelectInputNode[], fieldNames);
};

const applyOptionalFields = (
  node: TreeSelectNode,
  record: Record<string, unknown>,
  fieldNames: ResolvedTreeSelectFieldNames,
): void => {
  const disabled = readBoolean(record[fieldNames.disabled]);
  if (disabled !== undefined) node.disabled = disabled;
  const selectable = readBoolean(record[fieldNames.selectable]);
  if (selectable !== undefined) node.selectable = selectable;
  const icon = readString(record[fieldNames.icon]);
  if (icon !== undefined) node.icon = icon;
  const children = normalizeChildren(record[fieldNames.children], fieldNames);
  if (children) node.children = children;
};

const normalizeNode = (
  input: TreeSelectInputNode,
  fieldNames: ResolvedTreeSelectFieldNames,
): TreeSelectNode | null => {
  if (!input || typeof input !== 'object') return null;
  const record = input as Record<string, unknown>;
  const rawKey = record[fieldNames.key];
  if (rawKey === undefined || rawKey === null || rawKey === '') return null;
  const key = String(rawKey);
  const rawLabel = record[fieldNames.label];
  const node: TreeSelectNode = {
    key,
    label: rawLabel === undefined || rawLabel === null ? key : String(rawLabel),
  };
  applyOptionalFields(node, record, fieldNames);
  return node;
};

/** 把自定义字段的节点规范化为标准结构；缺少键的节点会被跳过。 */
export const normalizeTreeSelectNodes = (
  nodes: TreeSelectInputNode[],
  fieldNames: ResolvedTreeSelectFieldNames,
): TreeSelectNode[] => {
  const out: TreeSelectNode[] = [];
  for (const input of nodes) {
    const node = normalizeNode(input, fieldNames);
    if (node) out.push(node);
  }
  return out;
};

/** 扁平节点信息。 */
export interface TreeNodeInfo {
  node: TreeSelectNode;
  parentKey?: string;
  depth: number;
  path: TreeSelectNode[];
}

/** 展平树并记录父级与路径。 */
export const flattenTree = (
  nodes: TreeSelectNode[],
  depth = 1,
  parentKey?: string,
  path: TreeSelectNode[] = [],
): TreeNodeInfo[] => {
  const out: TreeNodeInfo[] = [];
  for (const node of nodes) {
    const currentPath = [...path, node];
    out.push({ node, parentKey, depth, path: currentPath });
    if (node.children?.length) {
      out.push(...flattenTree(node.children, depth + 1, node.key, currentPath));
    }
  }
  return out;
};

/** 收集所有可展开节点键。 */
export const collectExpandableKeys = (nodes: TreeSelectNode[]): string[] => {
  const out: string[] = [];
  for (const node of nodes) {
    if (node.children?.length) {
      out.push(node.key, ...collectExpandableKeys(node.children));
    }
  }
  return out;
};

/** 收集节点自身与全部后代键。 */
export const collectDescendantKeys = (node: TreeSelectNode, includeSelf = true): string[] => {
  const out = includeSelf ? [node.key] : [];
  for (const child of node.children ?? []) out.push(...collectDescendantKeys(child));
  return out;
};

/** 按关键词裁剪树，保留命中节点及其祖先。 */
export const filterTree = (
  nodes: TreeSelectNode[],
  query: string,
  match: (node: TreeSelectNode, query: string) => boolean,
): TreeSelectNode[] => {
  const keyword = query.trim();
  if (!keyword) return nodes;
  const out: TreeSelectNode[] = [];
  for (const node of nodes) {
    const children = node.children ? filterTree(node.children, keyword, match) : [];
    if (match(node, keyword) || children.length) {
      out.push({ ...node, children: children.length ? children : undefined });
    }
  }
  return out;
};

/** 把策略值还原为 UTree 需要的原始勾选键。 */
export const valuesToRawChecked = (
  values: string[],
  infos: Map<string, TreeNodeInfo>,
): string[] => {
  const out = new Set<string>();
  for (const value of values) {
    const info = infos.get(value);
    if (!info) {
      out.add(value);
      continue;
    }
    for (const key of collectDescendantKeys(info.node)) out.add(key);
  }
  return [...out];
};

/** 按策略把原始勾选键收敛为对外值。 */
export const rawCheckedToValues = (
  raw: string[],
  infos: Map<string, TreeNodeInfo>,
  roots: TreeSelectNode[],
  options: { strategy: 'all' | 'parent' | 'child'; strict: boolean },
): string[] => {
  if (options.strict || options.strategy === 'all') return [...raw];
  if (options.strategy === 'child') {
    return raw.filter((key) => !infos.get(key)?.node.children?.length);
  }
  const checked = new Set(raw);
  const resolve = (node: TreeSelectNode): { all: boolean; keys: string[] } => {
    const children = node.children ?? [];
    if (!children.length) {
      return { all: checked.has(node.key), keys: checked.has(node.key) ? [node.key] : [] };
    }
    const results = children.map(resolve);
    if (checked.has(node.key) || results.every((item) => item.all)) {
      return { all: true, keys: [node.key] };
    }
    return { all: false, keys: results.flatMap((item) => item.keys) };
  };
  return roots.flatMap((node) => resolve(node).keys);
};
