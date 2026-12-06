import { type Page } from '@playwright/test';
import { oneOrder, emptyOrders } from '../../mockData/orders';

export class OrdersApi {
  private page: Page;
  constructor(page: Page) {
    this.page = page;
  }
  async setOrderstWithOneItem() {
    await this.page.route('*/**/api/orders', async (route) => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify(oneOrder),
      });
    });
  }
  async setEmptyOrders() {
    await this.page.route('*/**/api/orders', async (route) => {
      await route.fulfill({
        status: 200,
        body: JSON.stringify(emptyOrders),
      });
    });
  }
}
