import { guestTest as test } from '../../fixtures/app.fixture';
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
    await authModal.signIn(testUsers.existing.email, testUsers.existing.password);
    await authModal.assertSignedIn();
  });

  test('Test sign up', async ({ authModal }) => {
    createdUserEmail = `${Date.now()}@test.ru`;
    await authModal.signUp('Рандом', createdUserEmail, testUsers.existing.password);
    await authModal.assertSignedIn();
  });

  test('Shows error for wrong password', async ({ homePage, authModal }) => {
    await homePage.openHomePage();
    await authModal.signIn(testUsers.existing.email, 'wrong-password');
    await authModal.assertError('Неверный email или пароль');
  });

  test('Reject duplicate registration', async ({ authModal }) => {
    await authModal.signUp('Ира', testUsers.existing.email, testUsers.existing.password);
    await authModal.assertError('Пользователь с таким email уже существует');
  });

  test('Empty value Name', async ({ authModal }) => {
    createdUserEmail = `${Date.now()}@test.ru`;
    await authModal.signUp('', createdUserEmail, testUsers.existing.password);
    await authModal.assertError('Введите имя.');
  });

  test('Empty value Email', async ({ authModal }) => {
    createdUserEmail = `${Date.now()}@test.ru`;
    await authModal.signUp('Ира', '', testUsers.existing.password);
    await authModal.assertError('Введите email и пароль.');
  });

  test('Empty value Password', async ({ authModal }) => {
    createdUserEmail = `${Date.now()}@test.ru`;
    await authModal.signUp('Ира', createdUserEmail, '');
    await authModal.assertError('Введите email и пароль.');
  });
});
