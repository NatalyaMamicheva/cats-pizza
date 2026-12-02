import { guestTest as test } from '../../fixtures/app.fixture';
import { CleanupApi } from '../api/cleanupApi';
import { testUsers } from '../data/testData';
import { testAddress } from '../data/testData';

test.describe.serial('Make orders', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.openHomePage();
  });
  test.afterEach(async ({ request }) => {
    const clenupApi = new CleanupApi(request);
    await clenupApi.deleteOrdersByEmail(testUsers.existing.email);
  });

  test('Test make order with login in checkout', async ({ homePage, checkoutPage, ordersPage }) => {
    await homePage.addFirstCatToCart();
    await homePage.goToCheckoutFromCart();
    await checkoutPage.signInInCheckout(testUsers.existing.email, testUsers.existing.password);
    await checkoutPage.fillAddress(testAddress);
    await checkoutPage.submit();
    await ordersPage.openMyOrders();
    await ordersPage.assertHasOrder();
  });
});
