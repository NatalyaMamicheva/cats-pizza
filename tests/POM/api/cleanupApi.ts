import { type APIRequestContext } from '@playwright/test';

export class CleanupApi {
  private request: APIRequestContext;
  private apiURL: string = 'http://localhost:3001/api';
  constructor(request: APIRequestContext, apiURL: string = 'http://localhost:3001/api') {
    this.request = request;
    this.apiURL = apiURL;
  }

  async deleteOrdersByEmail(email: string) {
    await this.request.delete(`${this.apiURL}/orders/by-email`, {
      data: { email: email },
    });
  }

  async deleteUsersByEmail(email: string) {
    await this.request.delete(`${this.apiURL}/users/by-email`, {
      data: { email: email },
    });
  }
}
