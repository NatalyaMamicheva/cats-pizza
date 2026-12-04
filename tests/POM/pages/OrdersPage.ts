import { expect, type Page } from '@playwright/test';
import { OrdersApi } from '../api/mockApi/OrdersApi';
import { AuthApi } from '../api/mockApi/AuthApi';

export class OrdersPage {
  private page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async openMyOrders() {
    await this.page.getByTestId('openMyOrders').click();
  }

  async openPageOrders() {
    await this.page.goto('/orders');
  }

  async setupApiWithOneItem() {
    const ordersApi = new OrdersApi(this.page);
    const authApi = new AuthApi(this.page);
    await authApi.setUpAuth();
    await ordersApi.setOrderstWithOneItem();
  }

  async setupApiEmptyItems() {
    const ordersApi = new OrdersApi(this.page);
    const authApi = new AuthApi(this.page);
    await authApi.setUpAuth();
    await ordersApi.setEmptyOrders();
  }

  async assertHasOrder() {
    await expect(this.page.getByTestId('ordersList').getByRole('listitem').first()).toBeVisible();
  }

  async assertHasCorrectPageViewWithOneOrder() {
    await expect(this.page).toHaveScreenshot('ordersListWithOneItem.png');
  }

  async assertHasCorrectPageViewEmptyOrdersList() {
    await expect(this.page).toHaveScreenshot('ordersEmptyList.png');
  }
}
