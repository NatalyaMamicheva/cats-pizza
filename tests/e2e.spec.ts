import { test, expect } from '@playwright/test';

test('Test sign in', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByTestId('signInButton').click();
  await page.getByLabel('Email:').fill('test@test.ru');
  await page.getByLabel('Пароль:').fill('Qwerty');
  await page.getByTestId('signInOrSignUpButton').click();
  await expect(page.getByTestId('signOutButton')).toBeVisible();
});

test('Test sign up', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByTestId('signInButton').click();
  await page.getByTestId('registerButton').click();
  await page.getByLabel('Имя:').fill('Натали');
  await page.getByLabel('Email:').fill(`${Date.now()}@test.ru`);
  await page.getByLabel('Пароль:', { exact: true }).fill('Qwerty');
  await page.getByLabel('Повторите пароль:', { exact: true }).fill('Qwerty');
  await page.getByTestId('signInOrSignUpButton').click();
  await expect(page.getByTestId('signOutButton')).toBeVisible();
});

test('Test make order with login', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByTestId('catCard_0').getByTestId('addToCartButton').click();
  await page.getByTestId('modalWindowAddToCartButton').click();
  await page.getByTestId('openCartButton').click();
  await page.getByTestId('makeOrderButton').click();
  await page.getByTestId('goToCartPageButton').click();
  await page.getByLabel('Email:').fill('nat@test.ru');
  await page.getByLabel('Пароль:').fill('Qwerty');
  await page.getByTestId('signInOrSignUpButton').click();
  await page.getByLabel('Город*:').fill('Самара');
  await page.getByLabel('Улица*:').fill('Ново-Садовая');
  await page.getByLabel('Дом*:').fill('200');
  await page.getByLabel('Квартира:').fill('36');
  await page.getByLabel('Комментарий курьеру:').fill('Привезите котика');
  await page.getByText('Онлайн-картой').click();
  await page.getByTestId('approveOrder').click();
  await expect(page.getByTestId('modalTitle')).toHaveText('Заказ оформлен');
  await page.getByTestId('closeSubmittedModalButton').click();
  await page.getByTestId('openMyOrders').click();
  await expect(page.getByTestId('ordersList').getByRole('listitem').first()).toBeVisible();
});

test('Test make order without login', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByTestId('signInButton').click();
  await page.getByLabel('Email:').fill('test@test.ru');
  await page.getByLabel('Пароль:').fill('Qwerty');
  await page.getByTestId('signInOrSignUpButton').click();
  await expect(page.getByTestId('signOutButton')).toBeVisible();
  await page.getByTestId('catCard_0').getByTestId('addToCartButton').click();
  await page.getByTestId('modalWindowAddToCartButton').click();
  await page.getByTestId('openCartButton').click();
  await page.getByTestId('makeOrderButton').click();
  await page.getByTestId('goToCartPageButton').click();
  await page.getByLabel('Город*:').fill('Самара');
  await page.getByLabel('Улица*:').fill('Ново-Садовая');
  await page.getByLabel('Дом*:').fill('200');
  await page.getByLabel('Квартира:').fill('36');
  await page.getByLabel('Комментарий курьеру:').fill('Привезите котика');
  await page.getByText('Онлайн-картой').click();
  await page.getByTestId('approveOrder').click();
  await expect(page.getByTestId('modalTitle')).toHaveText('Заказ оформлен');
  await page.getByTestId('closeSubmittedModalButton').click();
  await page.getByTestId('openMyOrders').click();
  await expect(page.getByTestId('ordersList').getByRole('listitem').first()).toBeVisible();
});
