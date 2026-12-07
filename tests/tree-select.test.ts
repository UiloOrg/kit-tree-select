import { UPopover } from '@uilo/kit-popover';
import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it } from 'vitest';

import { UTreeSelect } from '../src';
import {
  collectDescendantKeys,
  filterTree,
  flattenTree,
  rawCheckedToValues,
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
    expect(
      rawCheckedToValues(['root', 'a', 'b'], map, nodes, { strategy: 'all', strict: false }),
    ).toEqual(['root', 'a', 'b']);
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
});
