import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility & Keyboard Compliance Gate', () => {
  test('has zero automated WCAG 2.1 A/AA violations on the listing page', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('article').first()).toBeVisible();
    await expect(page.locator('aside a')).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });

  test('keyboard navigation covers filters, sponsored content and favorites', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('article').first()).toBeVisible();
    const min = page.locator('#filter-min-price');
    const type = page.locator('#filter-property-type');
    const reset = page.getByRole('button', { name: 'Reset Filters' });
    await page.keyboard.press('Tab');
    await expect(min).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(type).toBeFocused();
    // Filters apply immediately as values change; Reset is the actual third control.
    await page.keyboard.press('Tab');
    await expect(reset).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.locator('aside a')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.locator('article a').first()).toBeFocused();
    await page.keyboard.press('Tab');
    const favorite = page.locator('article').first().getByRole('button');
    await expect(favorite).toBeFocused();
    await expect(favorite).toHaveAttribute('aria-pressed', 'false');
    await page.keyboard.press('Space');
    await expect(favorite).toHaveAttribute('aria-pressed', 'true');
  });

  test('responsive grid and listing page have no uncaught browser errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/');
    await expect(page.locator('article')).toHaveCount(3);
    for (const [width, columns] of [[390, 1], [820, 2], [1280, 3]]) {
      await page.setViewportSize({ width, height: 900 });
      const actual = await page.getByRole('region', { name: 'Property listings' })
        .evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length);
      expect(actual).toBe(columns);
    }
    expect(errors).toEqual([]);
  });
});
