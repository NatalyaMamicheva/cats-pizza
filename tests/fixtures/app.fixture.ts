import { test as base } from '@playwright/test';
import { HomePage } from '../POM/pages/HomePage';
import { AuthModal } from '../POM/pages/AuthModal';
import { CheckoutPage } from '../POM/pages/CheckoutPage';
import { OrdersPage } from '../POM/pages/OrdersPage';
import { CartPage } from '../POM/pages/CartPage';
import path from 'path';
import process from 'process';

export const authFile = path.join(process.cwd(), 'playwright/.auth/existing-user.json');

// Объявляем типы ваших фикстур.
type MyFixtures = {
  homePage: HomePage;
  authModal: AuthModal;
  checkoutPage: CheckoutPage;
  ordersPage: OrdersPage;
  cartPage: CartPage;
};

type AppOptions = {
  storageState: string | undefined;
};

// Расширяем базовый тест, предоставляя "todoPage" и "settingsPage".
// Этот новый "test" может быть использован в нескольких тестовых файлах, и каждый из них получит фикстуры.
const appTest = base.extend<MyFixtures>({
  homePage: async ({ page }, use) => {
    // Настраиваем фикстуру.
    const homePage = new HomePage(page);
    // Используем значение фикстуры в тесте.
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use(homePage);
  },
  authModal: async ({ page }, use) => {
    // Настраиваем фикстуру.
    const authModal = new AuthModal(page);
    // Используем значение фикстуры в тесте.
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use(authModal);
  },
  checkoutPage: async ({ page }, use) => {
    // Настраиваем фикстуру.
    const checkoutPage = new CheckoutPage(page);
    // Используем значение фикстуры в тесте.
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use(checkoutPage);
  },
  ordersPage: async ({ page }, use) => {
    // Настраиваем фикстуру.
    const ordersPage = new OrdersPage(page);
    // Используем значение фикстуры в тесте.
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use(ordersPage);
  },
  cartPage: async ({ page }, use) => {
    // Настраиваем фикстуру.
    const cartPage = new CartPage(page);
    // Используем значение фикстуры в тесте.
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use(cartPage);
  },
});
export const guestTest = appTest;
export const authorizedTest = appTest.extend<AppOptions>({
  storageState: authFile,
});
export { expect } from '@playwright/test';
