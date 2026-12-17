import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('桌面 · 覆盖：基础展开、键盘与策略勾选', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  const trigger = page.locator('.u-tree-select').first();
  await trigger.click();
  const panel = page.locator('.u-tree-select__panel');
  await expect(panel).toBeVisible();

  const toggle = page.locator('.u-tree__toggle').first();
  await expect(toggle).toContainText('▾');
  await toggle.click();
  await expect(toggle).toContainText('▸');
  await toggle.click();
  await expect(toggle).toContainText('▾');

  await page.locator('.u-tree__label').filter({ hasText: 'UTable.vue' }).click();
  await expect(panel).toHaveCount(0);
  await expect(trigger.locator('.u-tree-select__value')).toContainText('UTable.vue');

  await trigger.focus();
  await page.keyboard.press('a');
  await expect(panel).toHaveCount(0);
  await page.keyboard.press('Enter');
  await expect(panel).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await page.keyboard.press('Space');
  await expect(panel).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await page.keyboard.press('ArrowDown');
  await expect(panel).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);

  await page.goto('/?demo=states');
  const readOnly = page.locator('.u-tree-select[aria-label="只读"]');
  await readOnly.focus();
  await page.keyboard.press('Enter');
  await expect(panel).toHaveCount(0);
  await page
    .locator('.u-tree-select[aria-label="禁用"]')
    .dispatchEvent('keydown', { key: 'Enter' });
  await expect(panel).toHaveCount(0);

  await page.goto('/?demo=strategy');
  const parentSelect = page.locator('.u-tree-select[aria-label="显示父级"]');
  await parentSelect.click();
  await expect(panel).toBeVisible();
  await expect(parentSelect.locator('.u-tag')).toContainText('团队');
  const bobLabel = page.locator('.u-tree__label').filter({ hasText: 'Bob' });
  await bobLabel.click();
  await expect(parentSelect.locator('.u-tag')).toHaveCount(1);
  await expect(parentSelect.locator('.u-tag')).toContainText('Alice');
  await bobLabel.click();
  await expect(parentSelect.locator('.u-tag')).toHaveCount(1);
  await expect(parentSelect.locator('.u-tag')).toContainText('团队');
  await captureStep(page, testInfo, '01-strategy', {
    selector: '.u-tree-select__panel',
    kind: 'focus',
  });

  for (const label of ['显示全部勾选', '显示子级', '不联动父子']) {
    await page.locator(`.u-tree-select[aria-label="${label}"]`).click();
    await expect(panel).toBeVisible();
    await page.locator('.u-tree__check .u-checkbox__box').first().click();
  }
  await page.keyboard.press('Escape');

  await page.goto('/?demo=checkable');
  const checkableTrigger = page.locator('.u-tree-select').first();
  await checkableTrigger.click();
  await expect(panel).toBeVisible();
  await expect(page.locator('.u-tree__check .u-checkbox__box')).toHaveCount(3);
  await page.locator('.u-tree__check .u-checkbox__box').nth(2).click();
  await expect(checkableTrigger.locator('.u-tag')).toHaveCount(2);

  expect(errors).toEqual([]);
});

test('桌面 · 覆盖：搜索、多选、折叠标签与事件', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const panel = page.locator('.u-tree-select__panel');

  await page.goto('/?demo=search');
  await page.locator('.u-tree-select').first().click();
  await expect(panel).toBeVisible();
  await page.locator('.u-tree-select__search').fill('表格');
  await expect(page.locator('.u-tree__label', { hasText: '表格' })).toHaveCount(1);
  await expect(page.locator('.u-tree__label', { hasText: '按钮' })).toHaveCount(0);
  await captureStep(page, testInfo, '02-search', {
    selector: '.u-tree-select__panel',
    kind: 'focus',
  });

  await page.goto('/?demo=collapse');
  const collapseTrigger = page.locator('.u-tree-select').first();
  await expect(collapseTrigger.locator('.demo-tag')).toHaveCount(2);
  await expect(collapseTrigger.locator('.u-tree-select__more')).toContainText('还有 3 项');
  await collapseTrigger.locator('.demo-tag__remove').first().click();
  await expect(collapseTrigger.locator('.u-tree-select__more')).toContainText('还有 2 项');
  await expect(collapseTrigger.locator('.demo-tag')).toHaveCount(2);

  await page.goto('/?demo=multiple');
  const multipleTrigger = page.locator('.u-tree-select').first();
  await multipleTrigger.click();
  await expect(panel).toBeVisible();
  await page.locator('.u-tree__label').filter({ hasText: '颜色' }).click();
  await expect(multipleTrigger.locator('.u-tag')).toHaveCount(1);
  await expect(panel).toBeVisible();
  await page.keyboard.press('Escape');

  await page.goto('/?demo=events');
  const eventsTrigger = page.locator('.u-tree-select').first();
  await eventsTrigger.locator('.u-tree-select__clear').click();
  await expect(page.locator('.demo-event')).toHaveText('已清空');
  await expect(eventsTrigger.locator('.u-tag')).toHaveCount(0);
  await eventsTrigger.click();
  await expect(panel).toBeVisible();
  const treeToggle = page.locator('.u-tree__toggle').first();
  await treeToggle.click();
  await expect(page.locator('.demo-event')).toContainText('展开');
  await treeToggle.click();
  await expect(page.locator('.u-tree__toggle').first()).toContainText('▾');
  await page.locator('.u-tree__label').filter({ hasText: '输入框' }).click();
  await expect(eventsTrigger.locator('.u-tag')).toHaveCount(1);
  await captureStep(page, testInfo, '03-events', {
    selector: '.u-tree-select__panel',
    kind: 'focus',
  });
  await eventsTrigger.locator('.u-tag__close').first().click();
  await expect(eventsTrigger.locator('.u-tag')).toHaveCount(0);

  expect(errors).toEqual([]);
});

test('桌面 · 覆盖：默认展开、受控展开、未知值与暴露接口', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const panel = page.locator('.u-tree-select__panel');

  await page.goto('/?demo=lab');
  await expect(page.locator('#ts-unknown .u-tree-select')).toContainText('ghost');

  const keyboardRoot = page.locator('#ts-default-expand .u-tree-select');
  await keyboardRoot.focus();
  await expect(keyboardRoot).toBeFocused();
  await keyboardRoot.press('Enter');
  await expect(panel).toBeVisible();
  await expect(keyboardRoot).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await keyboardRoot.press('Space');
  await expect(panel).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await keyboardRoot.press('ArrowDown');
  await expect(panel).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await keyboardRoot.evaluate((element) => {
    element.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }),
    );
  });
  await expect(panel).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);

  const defaultSelect = page.locator('#ts-default-expand .u-tree-select');
  await defaultSelect.click();
  await expect(panel).toBeVisible();
  await expect(page.locator('.u-tree__label').filter({ hasText: '叶' })).toHaveCount(1);
  await captureStep(page, testInfo, '04-default-expand', {
    selector: '.u-tree-select__panel',
    kind: 'focus',
  });
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);

  const filterSelect = page.locator('#ts-filter-method .u-tree-select');
  await filterSelect.click();
  await expect(panel).toBeVisible();
  await page.locator('.u-tree-select__search').fill('needle');
  await expect(page.locator('.u-tree__label').filter({ hasText: '目标' })).toHaveCount(1);
  await expect(page.locator('.u-tree__label').filter({ hasText: '其他' })).toHaveCount(0);
  await expect(page.locator('.u-tree__label').filter({ hasText: '分组' })).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);

  const controlled = page.locator('#ts-controlled .u-tree-select');
  await controlled.click();
  await expect(panel).toBeVisible();
  await expect(page.locator('.u-tree__label').filter({ hasText: '叶' })).toHaveCount(0);
  await page.locator('#ts-toggle-expanded').dispatchEvent('click');
  await expect(page.locator('.u-tree__label').filter({ hasText: '叶' })).toHaveCount(1);
  await page.keyboard.press('Escape');

  await page.locator('#ts-expose-read').click();
  await expect(page.locator('#ts-expose-info')).toContainText('root|popover');
  await page.locator('#ts-expose-focus').click();
  await page.locator('#ts-expose-open').click();
  await expect(panel).toBeVisible();
  await page.locator('#ts-expose-close').click();
  await expect(panel).toHaveCount(0);
  await page.locator('#ts-expose-clear').click();

  expect(errors).toEqual([]);
});

test('桌面 · 覆盖：移动抽屉、下钻与多选确认', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const drawer = page.locator('.u-drawer');

  const openSheet = async (label: string): Promise<void> => {
    await page.locator(`.u-tree-select[aria-label="${label}"]`).click();
    await expect(drawer).toBeVisible();
  };
  const closeByEscape = async (): Promise<void> => {
    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();
  };

  await page.goto('/?demo=sheet');

  await openSheet('自动面板');
  await expect(drawer.locator('.u-tree-select__body.is-columns')).toBeVisible();
  await captureStep(page, testInfo, '05-sheet-columns', { selector: '.u-drawer', kind: 'focus' });
  await closeByEscape();

  await openSheet('显式树布局');
  await expect(page.locator('.u-drawer .u-tree-select__body.is-columns')).toHaveCount(0);
  await closeByEscape();

  await openSheet('树模式');
  await expect(page.locator('.u-drawer .u-tree-select__body.is-columns')).toHaveCount(0);
  await closeByEscape();

  await openSheet('逐级下钻');
  await drawer.locator('.u-tree__label').filter({ hasText: '根' }).click();
  await expect(drawer.locator('.u-tree-select__crumb').filter({ hasText: '根' })).toBeVisible();
  await expect(drawer.locator('.u-tree__label').filter({ hasText: '中' })).toBeVisible();
  await drawer.locator('.u-tree__label').filter({ hasText: '中' }).click();
  await expect(drawer.locator('.u-tree-select__crumb')).toHaveCount(2);
  await expect(drawer.locator('.u-tree__label').filter({ hasText: '叶' })).toBeVisible();
  await drawer.locator('.u-tree-select__back').click();
  await expect(drawer.locator('.u-tree-select__crumb')).toHaveCount(1);
  await drawer.locator('.u-tree-select__crumb').first().click();
  await expect(drawer.locator('.u-tree-select__crumb')).toHaveCount(0);
  await drawer.locator('.u-tree__label').filter({ hasText: '根' }).click();
  await drawer.locator('.u-tree__label').filter({ hasText: '中' }).click();
  await drawer.locator('.u-tree__label').filter({ hasText: '叶' }).click();
  await expect(drawer).toBeHidden();
  await expect(page.locator('.u-tree-select[aria-label="逐级下钻"]')).toContainText('叶');

  await openSheet('多选限制');
  const multiTrigger = page.locator('.u-tree-select[aria-label="多选限制"]');
  const confirmButton = drawer.locator('[data-uilo-drawer-action="confirm"]');
  await expect(confirmButton).toBeDisabled();
  await expect(multiTrigger.locator('.u-tag')).toHaveCount(1);
  await drawer.locator('.u-tree__label').filter({ hasText: '乙' }).click();
  await expect(multiTrigger.locator('.u-tag')).toHaveCount(2);
  await expect(confirmButton).toBeEnabled();
  await drawer.locator('.u-tree__label').filter({ hasText: '丙' }).click();
  await expect(multiTrigger.locator('.u-tag')).toHaveCount(2);
  await confirmButton.click();
  await expect(drawer).toBeHidden();
  await expect(multiTrigger.locator('.u-tag')).toHaveCount(2);

  await openSheet('超出上限');
  await expect(drawer.locator('[data-uilo-drawer-action="confirm"]')).toBeDisabled();
  await closeByEscape();

  await openSheet('勾选草稿');
  const checkboxes = drawer.locator('.u-tree__check .u-checkbox__box');
  await expect(checkboxes).toHaveCount(3);
  await checkboxes.nth(1).click();
  await checkboxes.nth(2).click();
  const checkConfirm = drawer.locator('[data-uilo-drawer-action="confirm"]');
  await expect(checkConfirm).toBeEnabled();
  await checkConfirm.click();
  await expect(drawer).toBeHidden();
  const checkTrigger = page.locator('.u-tree-select[aria-label="勾选草稿"]');
  await expect(checkTrigger.locator('.u-tag')).toHaveCount(1);
  await expect(checkTrigger.locator('.u-tag')).toContainText('根');

  expect(errors).toEqual([]);
});
