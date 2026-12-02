import { guestTest as test } from '../../fixtures/app.fixture';

test.describe.serial('Home page and Cart page', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.openHomePage();
  });

  test('Catalog opens and shows cards', async ({ homePage }) => {
    await homePage.assertLodedHomePage();
    await homePage.assertCardsVisible();
  });

  test('Guest add first cat to cart and sees badge count', async ({ homePage }) => {
    await homePage.addFirstCatToCart();
    await homePage.assertCartBadgeCount(1);
  });

  test('Guest opens cart and navigates to cart page', async ({ homePage }) => {
    await homePage.addFirstCatToCart();
    await homePage.openCart();
    await homePage.goToCartPage();
    await homePage.assertCartPageOpened();
  });
});
