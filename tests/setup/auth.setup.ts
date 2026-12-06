import { test as setup } from '@playwright/test';
import { authFile } from '../fixtures/app.fixture';
import { HomePage } from '../POM/pages/HomePage';
import { AuthModal } from '../POM/pages/AuthModal';
import { testUsers } from '../POM/data/testData';

setup('Authenticate existing user', async ({ page }) => {
  const homePage = new HomePage(page);
  const authModal = new AuthModal(page);

  await homePage.openHomePage();
  await authModal.signUp(
    testUsers.existing.name,
    testUsers.existing.email,
    testUsers.existing.password,
  );
  await authModal.signIn(testUsers.existing.email, testUsers.existing.password);
  await authModal.assertSignedIn();

  await page.context().storageState({ path: authFile });
});
