import { expect, type Page } from '@playwright/test';

export class CartPage {
  private page: Page;
  constructor(page: Page) {
    this.page = page;
  }
  async openCartPage() {
    await this.page.goto('/cart');
  }
  async assertEmptyCart() {
    await expect(
      this.page.getByText('Корзина пуста. Добавьте котика с главной страницы.'),
    ).toBeVisible();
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
  async assertCatCounter(value: string) {
    await expect(this.page.getByTestId('itemCounter')).toHaveValue(value);
  }
  async checkoutFromCart() {
    await this.page.getByTestId('goToCartPageButton').click();
  }
}
