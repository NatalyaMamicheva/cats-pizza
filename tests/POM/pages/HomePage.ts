import { expect, type Page } from '@playwright/test';

export class HomePage {
  private page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async openHomePage() {
    await this.page.goto('/');
  }

  async assertLodedHomePage() {
    await expect(this.page).toHaveURL('/');
    await expect(this.page.getByTestId('homePageHeader')).toBeVisible();
  }

  async assertCardsVisible() {
    const cards = this.page.getByTestId(/catCard/);
    await expect(cards.first()).toBeVisible();
    await expect(cards).toHaveCount(9);
  }

  async addFirstCatToCart() {
    await this.page.getByTestId('catCard_0').getByTestId('addToCartButton').click();
    await this.page.getByTestId('modalWindowAddToCartButton').click();
  }

  async addSecondCatToCart() {
    await this.page.getByTestId('catCard_1').getByTestId('addToCartButton').click();
    await this.page.getByTestId('modalWindowAddToCartButton').click();
  }

  async assertCartBadgeCount(count: number) {
    await expect(this.page.getByTestId('openCartButton')).toContainText(`${count}`);
  }

  async openCart() {
    await this.page.getByTestId('openCartButton').click();
  }

  async goToCartPage() {
    await this.page.getByTestId('makeOrderButton').click();
  }

  async assertCartPageOpened() {
    await expect(this.page).toHaveURL(/\/cart$/);
    await expect(this.page.getByRole('heading', { name: 'Корзина' })).toBeVisible();
  }

  async goToCheckoutFromCart() {
    await this.openCart();
    await this.goToCartPage();
    await this.page.getByTestId('goToCartPageButton').click();
  }
}
