import { test, expect } from '@playwright/test';
import { RegisterFormPage } from '../pages/RegisterPage';

test('Fill registration form', async ({ page }) => {
  const register = new RegisterFormPage(page);

  await register.goto('https://app.playonereal.com/agent-signup');
  //await register.JoinLink.click();
  //await expect(page).toHaveURL('https://app.onereal.com/agent-signup');

  await register.fillform(
    'Samaleti1',
    'Purnachander1',
    'chandu11',
    'samaleti11@gmail.com',
    'Password@1231',
    'Password@1231',
    true,
    true,
    true,
  );

  await expect(page).toHaveURL('https://app.playonereal.com/agent-login');
});
