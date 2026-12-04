import { guestTest as test } from '../../../fixtures/app.fixture';

test('Cart page empty state', async ({ cartPage }) => {
  await cartPage.setupApiEmptyCart();
  await cartPage.openCartPage();
  await cartPage.assertHasCorrectEmptyView();
});

test('Cart page with items', async ({ cartPage }) => {
  await cartPage.setupApiCartWithItem();
  await cartPage.openCartPage();
  await cartPage.assertHasCorrectViewWithOneItem();
});
