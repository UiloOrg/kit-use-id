import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('useId · 覆盖默认前缀、自定义前缀与重渲染稳定性', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  const defaultValue = page.locator('#use-id-default-value');
  const customValue = page.locator('#use-id-custom-value');
  await expect(defaultValue).toHaveText(/^uilo-/);
  await expect(customValue).toHaveText(/^field-/);
  const defaultId = await defaultValue.textContent();
  const customId = await customValue.textContent();
  expect(defaultId).not.toBeNull();
  expect(customId).not.toBeNull();

  await expect(page.locator('#use-id-default-label')).toHaveAttribute('for', defaultId ?? '');
  await expect(page.locator(`[id="${defaultId ?? ''}"]`)).toBeVisible();
  await expect(page.locator('#use-id-custom-label')).toHaveAttribute('for', customId ?? '');
  await expect(page.locator(`[id="${customId ?? ''}"]`)).toBeVisible();
  await captureStep(page, testInfo, '01-entry', { selector: '#use-id-demo', kind: 'focus' });

  await page.locator('#use-id-rerender').click();
  await expect(page.locator('#use-id-tick')).toHaveText('1');
  await expect(defaultValue).toHaveText(defaultId ?? '');
  await expect(customValue).toHaveText(customId ?? '');
  await captureStep(page, testInfo, '02-result', { selector: '#use-id-rerender', kind: 'after' });

  expect(errors).toEqual([]);
});
