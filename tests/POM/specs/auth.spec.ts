import { test } from '../../fixtures/app.fixture';
import { CleanupApi } from '../api/cleanupApi';
import { testUsers } from '../data/testData';

test.describe('Auth user', () => {
  let createdUserEmail: string | null = null;

  test.beforeEach(async ({ homePage }) => {
    await homePage.openHomePage();
  });

  test.afterAll(async ({ request }) => {
    if (!createdUserEmail) return;

    const clenupApi = new CleanupApi(request);
    await clenupApi.deleteUsersByEmail(createdUserEmail);

    createdUserEmail = null;
  });

  test('Test sign in', async ({ authModal }) => {
    await authModal.openAuthModal();
    await authModal.signIn(testUsers.existing.email, testUsers.existing.password);
    await authModal.assertSignedIn();
  });

  test('Test sign up', async ({ authModal }) => {
    createdUserEmail = `${Date.now()}@test.ru`;
    await authModal.openAuthModal();
    await authModal.signUp('Рандом', createdUserEmail, testUsers.existing.password);
    await authModal.assertSignedIn();
  });
});
