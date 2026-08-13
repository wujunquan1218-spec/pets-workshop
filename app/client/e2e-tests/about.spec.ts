import { test, expect } from '@playwright/test';

test.describe('About Page', () => {
  test('should load about page and display content', async ({ page }) => {
    await page.goto('/about');
    
    // Check that the page title is correct
    await expect(page).toHaveTitle(/关于 - Tailspin Shelter/);
    
    // Check that the main heading is visible
    await expect(page.getByRole('heading', { name: '关于 Tailspin Shelter' })).toBeVisible();
    
    // Check that content is visible
    await expect(page.getByText('座落在西雅图市中心')).toBeVisible();
    await expect(page.getByText('“Tailspin” 这个名字')).toBeVisible();
    
    // Check the fictional organization note
    await expect(page.getByText('Tailspin Shelter 是为本工作坊创作的虚构组织')).toBeVisible();
  });

  test('should navigate back to homepage from about page', async ({ page }) => {
    await page.goto('/about');
    
    // Click the "Back to Dogs" button
    await page.getByRole('link', { name: '返回狗狗列表' }).click();
    
    // Should be redirected to homepage
    await expect(page).toHaveURL('/');
    await expect(page.getByRole('heading', { name: '欢迎来到 Tailspin Shelter' })).toBeVisible();
  });
});