import { UPopover } from '@uilo/kit-popover';
import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { UTreeSelect } from '../src';
import {
  collectDescendantKeys,
  filterTree,
  flattenTree,
  normalizeTreeSelectNodes,
  rawCheckedToValues,
  resolveTreeSelectFieldNames,
  valuesToRawChecked,
} from '../src/tree-select-helpers';

const nodes = [
  {
    key: 'root',
    label: '根',
    children: [
      { key: 'a', label: '甲' },
      { key: 'b', label: '乙' },
    ],
  },
  { key: 'c', label: '丙' },
];

afterEach(() => {
  document.body.innerHTML = '';
});

describe('tree select helpers', () => {
  it('展平并保留路径与层级', () => {
    const flat = flattenTree(nodes);
    expect(flat.map((item) => item.node.key)).toEqual(['root', 'a', 'b', 'c']);
    expect(flat[1]!.path.map((node) => node.label)).toEqual(['根', '甲']);
    expect(flat[1]!.depth).toBe(2);
  });

  it('搜索保留命中节点祖先', () => {
    const filtered = filterTree(nodes, '甲', (node, query) => node.label.includes(query));
    expect(filtered.map((node) => node.key)).toEqual(['root']);
    expect(filtered[0]!.children?.map((node) => node.key)).toEqual(['a']);
  });

  it('父节点值展开为后代原始勾选键', () => {
    const map = new Map(flattenTree(nodes).map((info) => [info.node.key, info] as const));
    expect(valuesToRawChecked(['root'], map)).toEqual(['root', 'a', 'b']);
    expect(valuesToRawChecked(['root', 'missing'], map)).toEqual(['root', 'a', 'b', 'missing']);
    expect(collectDescendantKeys(nodes[0]!)).toEqual(['root', 'a', 'b']);
  });

  it('child 策略只返回叶子键', () => {
    const map = new Map(flattenTree(nodes).map((info) => [info.node.key, info] as const));
    expect(
      rawCheckedToValues(['root', 'a', 'b'], map, nodes, { strategy: 'child', strict: false }),
    ).toEqual(['a', 'b']);
    expect(
      rawCheckedToValues(['root', 'a', 'b'], map, nodes, { strategy: 'parent', strict: false }),
    ).toEqual(['root']);
    expect(rawCheckedToValues(['a'], map, nodes, { strategy: 'parent', strict: false })).toEqual([
      'a',
    ]);
    expect(
      rawCheckedToValues(['root', 'a', 'b'], map, nodes, { strategy: 'all', strict: false }),
    ).toEqual(['root', 'a', 'b']);
  });
  it('按字段映射规范化自定义节点', () => {
    const fields = resolveTreeSelectFieldNames({ key: 'id', label: 'name', children: 'items' });
    const normalized = normalizeTreeSelectNodes(
      [
        {
          id: 'zhejiang',
          name: '浙江',
          items: [{ id: 'hangzhou', name: '杭州' }],
        },
      ],
      fields,
    );
    expect(normalized).toEqual([
      {
        key: 'zhejiang',
        label: '浙江',
        children: [{ key: 'hangzhou', label: '杭州' }],
      },
    ]);
  });

  it('未指定字段映射时使用标准字段', () => {
    expect(resolveTreeSelectFieldNames()).toEqual({
      key: 'key',
      label: 'label',
      children: 'children',
      disabled: 'disabled',
      selectable: 'selectable',
      icon: 'icon',
    });
  });
});

describe('UTreeSelect', () => {
  it('单选点击节点后提交并关闭', async () => {
    const wrapper = mount(UTreeSelect, {
      props: { nodes, defaultExpandedKeys: ['root'], placeholder: '请选择' },
      attachTo: document.body,
    });
    await wrapper.find('.u-tree-select').trigger('click');
    const labels = document.querySelectorAll<HTMLElement>('.u-tree__label');
    labels[1]!.click();
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['a']);
    wrapper.unmount();
  });

  it('多选点击节点累加值', async () => {
    const wrapper = mount(UTreeSelect, {
      props: { nodes, defaultExpandedKeys: ['root'], multiple: true },
      attachTo: document.body,
    });
    await wrapper.find('.u-tree-select').trigger('click');
    const labels = document.querySelectorAll<HTMLElement>('.u-tree__label');
    labels[1]!.click();
    await wrapper.vm.$nextTick();
    labels[2]!.click();
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['a', 'b']]);
    wrapper.unmount();
  });

  it('勾选使用 child 策略输出叶子值', async () => {
    const wrapper = mount(UTreeSelect, {
      props: {
        nodes,
        defaultExpandedKeys: ['root'],
        multiple: true,
        checkable: true,
      },
      attachTo: document.body,
    });
    await wrapper.find('.u-tree-select').trigger('click');
    const checkbox = document.querySelector<HTMLInputElement>('input[type="checkbox"]');
    checkbox!.click();
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['a', 'b']]);
    wrapper.unmount();
  });

  it('搜索过滤节点并保留路径标签', async () => {
    const wrapper = mount(UTreeSelect, {
      props: { nodes, searchable: true, showPath: true, defaultExpandedKeys: ['root'] },
      attachTo: document.body,
    });
    await wrapper.find('.u-tree-select').trigger('click');
    const search = document.querySelector<HTMLInputElement>('.u-tree-select__search');
    search!.value = '甲';
    search!.dispatchEvent(new Event('input'));
    await wrapper.vm.$nextTick();
    const visible = [...document.querySelectorAll<HTMLElement>('.u-tree__label')].map((item) =>
      item.textContent?.trim(),
    );
    expect(visible).toContain('甲');
    expect(visible).not.toContain('乙');
    wrapper.unmount();
  });

  it('透传 popover 与 tag 配置', () => {
    const wrapper = mount(UTreeSelect, {
      props: {
        nodes,
        multiple: true,
        modelValue: ['a'],
        subComponents: {
          popover: { props: { appendTo: '#tree-select-target' } },
          tag: { props: { variant: 'brand' } },
        },
      },
    });
    expect(wrapper.findComponent(UPopover).props('appendTo')).toBe('#tree-select-target');
    expect(wrapper.find('.u-tag--brand').exists()).toBe(true);
    wrapper.unmount();
  });

  it('移动 sheet 的 columns 双栏切换分类', async () => {
    const columns = [
      { key: 'zj', label: '浙江', children: [{ key: 'hz', label: '杭州' }] },
      { key: 'js', label: '江苏', children: [{ key: 'nj', label: '南京' }] },
    ];
    const wrapper = mount(UTreeSelect, {
      props: { nodes: columns, mobileMode: 'sheet', mobileLayout: 'columns' },
      attachTo: document.body,
    });
    await wrapper.find('.u-tree-select').trigger('click');
    await wrapper.vm.$nextTick();
    expect(document.querySelector('.u-tree-select__body.is-columns')).not.toBeNull();
    const nav = [...document.querySelectorAll<HTMLElement>('.u-tree-select__nav-item')];
    expect(nav.map((item) => item.textContent?.trim())).toEqual(['浙江', '江苏']);
    expect(document.querySelector('.u-tree__label')?.textContent?.trim()).toBe('杭州');
    nav[1]!.click();
    await wrapper.vm.$nextTick();
    expect(document.querySelector('.u-tree__label')?.textContent?.trim()).toBe('南京');
    wrapper.unmount();
  });

  it('显式 sheet 模式渲染抽屉', async () => {
    const wrapper = mount(UTreeSelect, {
      props: { nodes, mobileMode: 'sheet', multiple: true },
      attachTo: document.body,
    });
    await wrapper.find('.u-tree-select').trigger('click');
    await wrapper.vm.$nextTick();
    expect(document.querySelector('.u-drawer')).not.toBeNull();
    wrapper.unmount();
  });

  it('字段映射渲染自定义键与文本', async () => {
    const wrapper = mount(UTreeSelect, {
      props: {
        nodes: [
          {
            id: 'zhejiang',
            name: '浙江',
            items: [{ id: 'hangzhou', name: '杭州' }],
          },
        ],
        fieldNames: { key: 'id', label: 'name', children: 'items' },
        defaultExpandedKeys: ['zhejiang'],
      },
      attachTo: document.body,
    });
    await wrapper.find('.u-tree-select').trigger('click');
    const visible = [...document.querySelectorAll<HTMLElement>('.u-tree__label')].map((item) =>
      item.textContent?.trim(),
    );
    expect(visible).toContain('杭州');
    wrapper.unmount();
  });

  it('只读时聚焦但不打开面板', async () => {
    const wrapper = mount(UTreeSelect, {
      props: { nodes, readOnly: true, defaultExpandedKeys: ['root'] },
      attachTo: document.body,
    });
    await wrapper.find('.u-tree-select').trigger('click');
    expect(document.querySelector('.u-tree__label')).toBeNull();
    expect(wrapper.emitted('update:open')).toBeUndefined();
    expect(wrapper.find('.u-tree-select').attributes('aria-readonly')).toBe('true');
    wrapper.unmount();
  });

  it('超过最大数量时忽略本次选择', async () => {
    const wrapper = mount(UTreeSelect, {
      props: {
        nodes: [
          { key: 'a', label: '甲' },
          { key: 'b', label: '乙' },
        ],
        multiple: true,
        max: 1,
      },
      attachTo: document.body,
    });
    await wrapper.find('.u-tree-select').trigger('click');
    const labels = [...document.querySelectorAll<HTMLElement>('.u-tree__label')];
    labels[0]!.click();
    await wrapper.vm.$nextTick();
    labels[1]!.click();
    await wrapper.vm.$nextTick();
    const emissions = wrapper.emitted('update:modelValue') ?? [];
    expect(emissions.at(-1)).toEqual([['a']]);
    wrapper.unmount();
  });

  it('受控展开等待父级更新', async () => {
    const wrapper = mount(UTreeSelect, {
      props: { nodes, open: false, defaultExpandedKeys: ['root'] },
      attachTo: document.body,
    });
    await wrapper.find('.u-tree-select').trigger('click');
    expect(wrapper.emitted('update:open')?.[0]).toEqual([true]);
    expect(document.querySelector('.u-tree__label')).toBeNull();
    await wrapper.setProps({ open: true });
    await wrapper.vm.$nextTick();
    expect(document.querySelector('.u-tree__label')).not.toBeNull();
    wrapper.unmount();
  });

  it('移动端关闭确认后点选即提交', async () => {
    const wrapper = mount(UTreeSelect, {
      props: {
        nodes: [
          { key: 'a', label: '甲' },
          { key: 'b', label: '乙' },
        ],
        multiple: true,
        checkable: true,
        mobileMode: 'sheet',
        needConfirm: false,
      },
      attachTo: document.body,
    });
    await wrapper.find('.u-tree-select').trigger('click');
    const checkbox = await vi.waitFor(() => {
      const input = document.querySelector<HTMLInputElement>('input[type="checkbox"]');
      expect(input).not.toBeNull();
      return input!;
    });
    checkbox.click();
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['a']]);
    wrapper.unmount();
  });

  it('移动端最少数量未满足时禁用确认', async () => {
    const wrapper = mount(UTreeSelect, {
      props: {
        nodes: [
          { key: 'a', label: '甲' },
          { key: 'b', label: '乙' },
        ],
        multiple: true,
        checkable: true,
        mobileMode: 'sheet',
        min: 2,
      },
      attachTo: document.body,
    });
    await wrapper.find('.u-tree-select').trigger('click');
    const checkbox = await vi.waitFor(() => {
      const input = document.querySelector<HTMLInputElement>('input[type="checkbox"]');
      expect(input).not.toBeNull();
      return input!;
    });
    checkbox.click();
    await wrapper.vm.$nextTick();
    const confirm = document.querySelector<HTMLButtonElement>(
      '[data-uilo-drawer-action="confirm"]',
    );
    expect(confirm?.disabled).toBe(true);
    wrapper.unmount();
  });

  it('渲染加载态、标签插槽与桌面底部插槽', async () => {
    const wrapper = mount(UTreeSelect, {
      props: {
        nodes,
        multiple: true,
        modelValue: ['a', 'b', 'c'],
        maxTagCount: 1,
        loading: true,
        defaultExpandedKeys: ['root'],
      },
      slots: {
        tag: ({ label }: { label: string }) => `tag:${label}`,
        maxTagPlaceholder: ({ count }: { count: number }) => `more:${count}`,
        loading: () => 'loading-text',
        footer: () => 'footer-text',
      },
      attachTo: document.body,
    });
    await wrapper.find('.u-tree-select').trigger('click');
    await wrapper.vm.$nextTick();
    expect(document.body.textContent).toContain('tag:甲');
    expect(document.body.textContent).toContain('more:2');
    expect(document.body.textContent).toContain('loading-text');
    expect(document.body.textContent).toContain('footer-text');
    wrapper.unmount();
  });

  it('透传内部气泡标题插槽', async () => {
    const wrapper = mount(UTreeSelect, {
      props: { nodes, defaultExpandedKeys: ['root'] },
      slots: { 'sub-component-popover-title': () => 'popover-title' },
      attachTo: document.body,
    });
    await wrapper.find('.u-tree-select').trigger('click');
    await wrapper.vm.$nextTick();
    expect(document.querySelector('.u-popover__title')?.textContent?.trim()).toBe('popover-title');
    wrapper.unmount();
  });

  it('clearable 在选中时渲染清除按钮并清空', async () => {
    const wrapper = mount(UTreeSelect, {
      props: { nodes, modelValue: 'a', clearable: true },
      attachTo: document.body,
    });
    const clear = wrapper.find('.u-tree-select__clear');
    expect(clear.exists()).toBe(true);
    expect(wrapper.find('.u-tree-select__value').text()).toContain('甲');
    await clear.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['']);
    expect(wrapper.emitted('clear')).toHaveLength(1);
    wrapper.unmount();
  });

  it('移动 sheet 搜索框可输入并派发 search', async () => {
    const wrapper = mount(UTreeSelect, {
      props: { nodes, mobileMode: 'sheet', searchable: true, multiple: true },
      attachTo: document.body,
    });
    await wrapper.find('.u-tree-select').trigger('click');
    const search = await vi.waitFor(() => {
      const input = document.querySelector<HTMLInputElement>('.u-tree-select__search');
      expect(input).not.toBeNull();
      return input!;
    });
    search.value = '甲';
    search.dispatchEvent(new Event('input'));
    await wrapper.vm.$nextTick();
    search.dispatchEvent(new Event('input'));
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted('search')?.at(-1)).toEqual(['甲']);
    const labels = [...document.querySelectorAll<HTMLElement>('.u-tree__label')].map((item) =>
      item.textContent?.trim(),
    );
    expect(labels).toContain('甲');
    wrapper.unmount();
  });
});
