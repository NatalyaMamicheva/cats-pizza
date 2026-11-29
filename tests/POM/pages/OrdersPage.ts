import { expect, type Page } from '@playwright/test';

export class OrdersPage {
  constructor(private page: Page) {
    this.page = page;
  }

  async openMyOrders() {
    await this.page.getByTestId('openMyOrders').click();
  }

  async assertHasOrder() {
    await expect(this.page.getByTestId('ordersList').getByRole('listitem').first()).toBeVisible();
  }
}
