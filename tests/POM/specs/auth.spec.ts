import { test } from '../../fixtures/app.fixture';
import { CleanupApi } from '../api/cleanupApi';
import { testUsers } from '../data/testData';

test.describe('Auth user', () => {
  let createdUserEmail: string | null = null;

  test.afterAll(async ({ request }) => {
    if (!createdUserEmail) return;

    const clenupApi = new CleanupApi(request);
    await clenupApi.deleteUsersByEmail(createdUserEmail);

    createdUserEmail = null;
  });

  test('Test sign in', async ({ homePage, authModal }) => {
    await homePage.openPage();
    await authModal.openAuthModal();
    await authModal.signIn(testUsers.existing.email, testUsers.existing.password);
    await authModal.assertSignedIn();
  });

  test('Test sign up', async ({ homePage, authModal }) => {
    createdUserEmail = `${Date.now()}@test.ru`;
    await homePage.openPage();
    await authModal.openAuthModal();
    await authModal.signUp('Рандом', createdUserEmail, testUsers.existing.password);
    await authModal.assertSignedIn();
  });
});
