import { guestTest as test } from '../../../fixtures/app.fixture';

test('Oprders page empty state', async ({ ordersPage }) => {
  await ordersPage.setupApiEmptyItems();
  await ordersPage.openPageOrders();
  await ordersPage.assertHasCorrectPageViewEmptyOrdersList();
});

test('Orders page with items', async ({ ordersPage }) => {
  await ordersPage.setupApiWithOneItem();
  await ordersPage.openPageOrders();
  await ordersPage.assertHasCorrectPageViewWithOneOrder();
});
