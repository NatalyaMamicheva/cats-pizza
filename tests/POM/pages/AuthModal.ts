import { expect, type Page } from '@playwright/test';

export class AuthModal {
  private page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async openAuthModal() {
    await this.page.getByTestId('signInButton').click();
  }

  async openRegisterButton() {
    await this.page.getByTestId('registerButton').click();
  }

  private getModalLocator() {
    return this.page.getByTestId('modal');
  }

  async signIn(email: string, password: string) {
    await this.openAuthModal();
    await this.page.getByLabel('Email:').fill(email);
    await this.page.getByLabel('Пароль:').fill(password);
    await this.page.getByTestId('signInOrSignUpButton').click();
  }

  async signUp(name: string, email: string, password: string) {
    await this.openAuthModal();
    await this.page.getByTestId('registerButton').click();
    await this.page.getByLabel('Имя:').fill(name);
    await this.page.getByLabel('Email:').fill(email);
    await this.page.getByLabel('Пароль:', { exact: true }).fill(password);
    await this.page.getByLabel('Повторите пароль:', { exact: true }).fill(password);
    await this.page.getByTestId('signInOrSignUpButton').click();
  }

  async assertSignedIn() {
    await expect(this.page.getByTestId('signOutButton')).toBeVisible({ timeout: 15000 });
  }

  async assertError(message: string) {
    await expect(this.page.getByText(message)).toBeVisible();
  }
  async assertSignInModalHasCorrectView() {
    await expect(this.getModalLocator()).toHaveScreenshot('singInModal.png');
  }
  async assertSignUpModalHasCorrectView() {
    await expect(this.getModalLocator()).toHaveScreenshot('singUpModal.png');
  }
}
