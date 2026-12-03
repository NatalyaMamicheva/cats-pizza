import { guestTest as test } from '../../fixtures/app.fixture';

test('Shows empty cart state', async ({ cartPage }) => {
  await cartPage.openCartPage();
  await cartPage.assertEmptyCart();
});

test('Removing last item makes cart empty', async ({ cartPage, homePage }) => {
  await homePage.openHomePage();
  await homePage.addFirstCatToCart();
  await cartPage.openCartPage();
  await cartPage.removeFirstItem();
  await cartPage.assertEmptyCart();
});

test('Clear cart removes all items', async ({ cartPage, homePage }) => {
  await homePage.openHomePage();
  await homePage.addFirstCatToCart();
  await homePage.addSecondCatToCart();
  await cartPage.openCartPage();
  await cartPage.clearCart();
  await cartPage.assertEmptyCart();
});

test('Changing quantity updates cart badge input value', async ({ cartPage, homePage }) => {
  await homePage.openHomePage();
  await homePage.addFirstCatToCart();
  await cartPage.openCartPage();
  await cartPage.addOneMoreSameCat();
  await homePage.assertCartBadgeCount(2);
  await cartPage.assertCatCounter('2');
});
