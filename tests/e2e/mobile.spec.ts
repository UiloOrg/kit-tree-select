import { expect, test, type Page } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  hasTouch: true,
});

const prepare = async (page: Page, demo = ''): Promise<void> => {
  await page.addInitScript(() => {
    document.documentElement.setAttribute('data-uilo-touch', '');
  });
  await page.goto(demo ? `/?demo=${demo}` : '/');
  await page.locator('.u-tree-select').first().waitFor();
};

test('移动端 · 底部面板与触屏热区', async ({ page }, testInfo) => {
  await prepare(page);
  await page.locator('.u-tree-select').first().click();
  const drawer = page.locator('.u-drawer');
  await expect(drawer).toBeVisible();

  const metrics = await page.evaluate(() => {
    const panel = document.querySelector<HTMLElement>('.u-drawer');
    const rows = [...document.querySelectorAll<HTMLElement>('.u-tree__item')];
    return {
      panelWidth: panel?.getBoundingClientRect().width ?? 0,
      panelHeight: panel?.getBoundingClientRect().height ?? 0,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      minRow: Math.min(...rows.map((row) => row.getBoundingClientRect().height)),
      overflow: document.querySelector<HTMLElement>('.u-drawer')?.scrollWidth ?? 0,
    };
  });
  expect(metrics.panelWidth).toBeGreaterThanOrEqual(metrics.viewportWidth - 2);
  expect(metrics.panelHeight).toBeLessThanOrEqual(metrics.viewportHeight * 0.8 + 2);
  expect(metrics.minRow).toBeGreaterThanOrEqual(44);
  expect(metrics.overflow).toBeLessThanOrEqual(metrics.viewportWidth + 1);
  await captureStep(page, testInfo, '01-sheet', { selector: '.u-drawer', kind: 'after' });

  await page.locator('.u-drawer .u-tree__label').nth(1).click();
  await expect(drawer).toBeHidden();
  await captureStep(page, testInfo, '02-selected', { selector: '.u-tree-select', kind: 'after' });
});

test('移动端 · 多选确认与搜索', async ({ page }, testInfo) => {
  await prepare(page, 'events');
  await page.locator('.u-tree-select').first().click();
  const drawer = page.locator('.u-drawer');
  await expect(drawer).toBeVisible();
  await drawer.locator('.u-tree-select__search').fill('输入框');
  const matched = drawer.locator('.u-tree__label', { hasText: '输入框' });
  await expect(matched).toHaveCount(1);
  await matched.first().click();
  await page.getByRole('button', { name: '确认' }).click();
  await expect(drawer).toBeHidden();
  await captureStep(page, testInfo, '03-multiple', {
    selector: '.u-tree-select',
    kind: 'after',
  });
});

test('移动端 · 关闭确认后即时提交', async ({ page }, testInfo) => {
  await prepare(page, 'multiple');
  await page.locator('.u-tree-select').first().click();
  const drawer = page.locator('.u-drawer');
  await expect(drawer).toBeVisible();
  const trigger = page.locator('.u-tree-select').first();
  await expect(trigger.locator('.u-tag')).toHaveCount(2);
  await drawer.locator('.u-tree__label', { hasText: '颜色' }).first().click();
  await expect(trigger.locator('.u-tag')).toHaveCount(1);
  await expect(drawer).toBeVisible();
  await page.getByRole('button', { name: '取消' }).click();
  await expect(drawer).toBeHidden();
  await expect(trigger.locator('.u-tag')).toHaveCount(1);
  await captureStep(page, testInfo, '03-immediate', {
    selector: '.u-tree-select',
    kind: 'after',
  });
});

test.describe('Android 平板', () => {
  test.use({ viewport: { width: 800, height: 1280 }, hasTouch: true });

  test('平板触屏仍使用底部面板', async ({ page }, testInfo) => {
    await prepare(page);
    await page.locator('.u-tree-select').first().click();
    const drawer = page.locator('.u-drawer');
    await expect(drawer).toBeVisible();
    const width = await drawer.evaluate((element) => element.getBoundingClientRect().width);
    expect(width).toBeGreaterThanOrEqual(798);
    await captureStep(page, testInfo, '04-tablet-sheet', {
      selector: '.u-drawer',
      kind: 'after',
    });
  });
});

test('移动端 · columns 双栏分类', async ({ page }, testInfo) => {
  await prepare(page, 'columns');
  await page.locator('.u-tree-select').first().click();
  await expect(page.locator('.u-tree-select__body.is-columns')).toBeVisible();
  const nav = page.locator('.u-tree-select__nav-item');
  await expect(nav).toHaveCount(3);
  await expect(page.locator('.u-tree__label').first()).toContainText('杭州');
  await nav.nth(1).click();
  await expect(page.locator('.u-tree__label').first()).toContainText('南京');
  await captureStep(page, testInfo, '05-columns', {
    selector: '.u-drawer',
    kind: 'after',
  });
});
