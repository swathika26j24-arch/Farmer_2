import { expect, test } from '@playwright/test';

test('browse and open a scheme from the catalog', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Skip' }).click();
  await page.getByRole('tab', { name: /Schemes/ }).click();

  await expect(page.getByRole('heading', { name: 'Schemes' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Filter Schemes' })).toBeVisible();
  await page.getByPlaceholder('Search schemes, subsidies, insurance...').last().fill('PM-KISAN');
  await expect(page.getByText('PM-KISAN (Sample Entry)').first()).toBeVisible();
  await page.getByRole('button', { name: 'View Details' }).first().click();

  await expect(page.getByText('PM-KISAN (Sample Entry)').first()).toBeVisible();
});

test('onboarding exposes selected slide tabs and the home page fits a narrow viewport', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto('/');

  await expect(page.getByRole('tab', { name: 'Slide 1 of 3' })).toHaveAttribute(
    'aria-selected',
    'true'
  );
  await page.getByRole('button', { name: 'Skip' }).click();
  await expect(page.getByRole('heading', { name: 'Home' })).toBeVisible();

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  expect(hasHorizontalOverflow).toBe(false);
});
