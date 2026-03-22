import { test } from '@playwright/test';
import { AmazonHomePage } from '../pages/Amazon';

test('amazon Homepage validate', async ({ page }) => {
  const homePage = new AmazonHomePage(page);

  await homePage.goto('https://www.amazon.com/');
  
  await homePage.AmazonHome();
});
