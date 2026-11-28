import { test, expect } from '@playwright/test';
import { request } from 'http';

const TEST_USER_EMAIL = 'nat@test.ru';
const TEST_USER_PASSWORD = 'Qwerty';
const API_URL = 'http://localhost:3001/api';

test.describe('Auth user', () => {
  let createdUserEmail: string | null = null;

  test.afterAll(async ({ request }) => {
    if (!createdUserEmail) return;

    await request.delete(`${API_URL}/users/by-email`, {
      data: { email: createdUserEmail },
    });

    createdUserEmail = null;
  });

  test('Test sign in', async ({ page }) => {
    await page.goto('http://localhost:5173/');
    await page.getByTestId('signInButton').click();
    await page.getByLabel('Email:').fill(TEST_USER_EMAIL);
    await page.getByLabel('Пароль:').fill(TEST_USER_PASSWORD);
    await page.getByTestId('signInOrSignUpButton').click();
    await expect(page.getByTestId('signOutButton')).toBeVisible();
  });

  test('Test sign up', async ({ page }) => {
    createdUserEmail = `${Date.now()}@test.ru`;
    await page.goto('http://localhost:5173/');
    await page.getByTestId('signInButton').click();
    await page.getByTestId('registerButton').click();
    await page.getByLabel('Имя:').fill('Натали');
    await page.getByLabel('Email:').fill(createdUserEmail);
    await page.getByLabel('Пароль:', { exact: true }).fill(TEST_USER_PASSWORD);
    await page.getByLabel('Повторите пароль:', { exact: true }).fill(TEST_USER_PASSWORD);
    await page.getByTestId('signInOrSignUpButton').click();
    await expect(page.getByTestId('signOutButton')).toBeVisible();
  });
});

test.describe.serial('Make orders', () => {
  test.afterEach(async ({ request }) => {
    await request.delete(`${API_URL}/orders/by-email`, {
      data: { email: TEST_USER_EMAIL },
    });
  });

  test('Test make order with login', async ({ page }) => {
    await page.goto('http://localhost:5173/');
    await page.getByTestId('catCard_0').getByTestId('addToCartButton').click();
    await page.getByTestId('modalWindowAddToCartButton').click();
    await page.getByTestId('openCartButton').click();
    await page.getByTestId('makeOrderButton').click();
    await page.getByTestId('goToCartPageButton').click();
    await page.getByLabel('Email:').fill(TEST_USER_EMAIL);
    await page.getByLabel('Пароль:').fill(TEST_USER_PASSWORD);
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
    await page.getByLabel('Email:').fill(TEST_USER_EMAIL);
    await page.getByLabel('Пароль:').fill(TEST_USER_PASSWORD);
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
});
