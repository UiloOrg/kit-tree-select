import { expect, test, type Page } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test.use({ viewport: { width: 1440, height: 900 } });

const prepare = async (page: Page, demo = ''): Promise<void> => {
  await page.goto(demo ? `/?demo=${demo}` : '/');
  await page.locator('.u-tree-select').first().waitFor();
};

test('桌面 · 单选择与路径回显', async ({ page }, testInfo) => {
  await prepare(page);
  const trigger = page.locator('.u-tree-select').first();
  await trigger.click();
  await expect(page.locator('.u-popover').first()).toBeVisible();
  await page.locator('.u-tree__label', { hasText: 'UTable.vue' }).first().click();
  await expect(trigger.locator('.u-tree-select__value')).toContainText('UTable.vue');
  await expect(page.locator('.u-popover').first()).toBeHidden();
  await captureStep(page, testInfo, 'desktop-basic', { selector: '.u-tree-select', kind: 'after' });
});

test('桌面 · 搜索与自定义字段', async ({ page }, testInfo) => {
  await prepare(page, 'search');
  await page.locator('.u-tree-select').first().click();
  await page.locator('.u-tree-select__search').fill('表格');
  const matched = page.locator('.u-tree__label', { hasText: '表格' });
  await expect(matched).toHaveCount(1);
  await expect(matched.first()).toContainText('表格');
  await expect(page.locator('.u-tree__label', { hasText: '按钮' })).toHaveCount(0);
  await captureStep(page, testInfo, 'desktop-search', {
    selector: '.u-tree-select__panel',
    kind: 'after',
  });

  await prepare(page, 'fieldnames');
  await page.locator('.u-tree-select').first().click();
  await expect(page.locator('.u-tree__label', { hasText: '杭州' }).first()).toBeVisible();
});

test('桌面 · 勾选联动与标签', async ({ page }, testInfo) => {
  await prepare(page, 'checkable');
  await page.locator('.u-tree-select').first().click();
  await page.locator('.u-tree__check .u-checkbox__box').first().click();
  await expect(page.locator('.u-tree-select .u-tag')).toHaveCount(2);
  await captureStep(page, testInfo, 'desktop-checkable', {
    selector: '.u-tree-select',
    kind: 'after',
  });
});

test('桌面 · 事件与受控展开', async ({ page }, testInfo) => {
  await prepare(page, 'events');
  await page.locator('.u-tree-select').first().click();
  await page.locator('.u-tree-select__search').fill('按钮');
  await expect(page.locator('.demo-event')).toContainText('搜索：按钮');

  await prepare(page, 'open');
  await page.getByRole('button', { name: '打开面板' }).click();
  await expect(page.locator('#open-controlled')).toHaveAttribute('aria-expanded', 'true');
  await captureStep(page, testInfo, 'desktop-events', {
    selector: '#open-controlled',
    kind: 'after',
  });
});
