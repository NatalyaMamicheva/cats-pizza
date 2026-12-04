import { expect, type Page } from '@playwright/test';
import { CartApi } from '../api/mockApi/CartApi';

export class CartPage {
  private page: Page;
  constructor(page: Page) {
    this.page = page;
  }
  async openCartPage() {
    await this.page.goto('/cart');
  }

  async setupApiEmptyCart() {
    const cartApi = new CartApi(this.page);
    await cartApi.setEmptyCart();
  }

  async setupApiCartWithItem() {
    const cartApi = new CartApi(this.page);
    await cartApi.setCartWithOneItem();
  }

  async removeFirstItem() {
    await this.page.getByRole('button', { name: 'Удалить' }).first().click();
  }
  async clearCart() {
    await this.page.getByRole('button', { name: 'Очистить корзину' }).click();
  }
  async addOneMoreSameCat() {
    await this.page.getByRole('button', { name: '+' }).click();
  }
  async checkoutFromCart() {
    await this.page.getByTestId('goToCartPageButton').click();
  }
  async assertCatCounter(value: string) {
    await expect(this.page.getByTestId('itemCounter')).toHaveValue(value);
  }
  async assertEmptyCart() {
    await expect(
      this.page.getByText('Корзина пуста. Добавьте котика с главной страницы.'),
    ).toBeVisible();
  }
  async assertHasCorrectViewWithOneItem() {
    await expect(this.page).toHaveScreenshot('cartWithOneItem.png');
  }

  async assertHasCorrectEmptyView() {
    await expect(this.page).toHaveScreenshot('emptyCart.png');
  }
}
