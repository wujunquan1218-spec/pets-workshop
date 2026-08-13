import { test, expect } from '@playwright/test';

test.describe('Tailspin Shelter Homepage', () => {
  test('should load homepage and display title', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Tailspin Shelter - 找到你的最佳伙伴/);

    await expect(page.getByRole('heading', { name: '欢迎来到 Tailspin Shelter' })).toBeVisible();

    await expect(page.getByText('在我们精心挑选的狗狗中')).toBeVisible();
  });

  test('should display dog list', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: '可领养的狗狗' })).toBeVisible();

    const dogList = page.getByTestId('dog-list');
    await expect(dogList).toBeVisible();

    const dogCards = page.getByTestId('dog-card');
    await expect(dogCards).toHaveCount(6);
  });

  test('should display dog names and breeds', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByTestId('dog-name').nth(0)).toHaveText('Buddy');
    await expect(page.getByTestId('dog-breed').nth(0)).toHaveText('Golden Retriever');

    await expect(page.getByTestId('dog-name').nth(1)).toHaveText('Luna');
    await expect(page.getByTestId('dog-breed').nth(1)).toHaveText('Husky');

    await expect(page.getByTestId('dog-name').nth(2)).toHaveText('Max');
    await expect(page.getByTestId('dog-breed').nth(2)).toHaveText('German Shepherd');
  });

  test('should display pagination controls', async ({ page }) => {
    await page.goto('/');

    const pagination = page.getByTestId('pagination');
    await expect(pagination).toBeVisible();
    await expect(page.getByTestId('pagination-info')).toContainText('第 1 页，共 2 页');
    await expect(page.getByTestId('pagination-next')).toBeVisible();
  });

  test('should navigate to page 2', async ({ page }) => {
    await page.goto('/');

    await page.getByTestId('pagination-next').click();
    await expect(page).toHaveURL(/page=2/);

    const dogCards = page.getByTestId('dog-card');
    await expect(dogCards).toHaveCount(4);
    await expect(page.getByTestId('dog-name').nth(0)).toHaveText('Rocky');
  });
});
