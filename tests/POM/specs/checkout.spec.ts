import { authorizedTest as test } from '../../fixtures/app.fixture';

test.describe.serial('Make orders', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.openHomePage();
  });

  test('Authorized user sees validation error for empty required addres fields', async ({
    homePage,
    checkoutPage,
    cartPage,
  }) => {
    await homePage.addFirstCatToCart();
    await cartPage.openCartPage();
    await cartPage.checkoutFromCart();
    await checkoutPage.submitWithoutAddress();
    await checkoutPage.assertCheckoutOpened();
    await checkoutPage.assertValidationError('Пожалуйста, заполните обязательные поля адреса.');
  });
});
