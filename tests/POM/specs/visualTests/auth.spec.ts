import { guestTest as test } from '../../../fixtures/app.fixture';

test('Sign in correct modal has correct view', async ({ homePage, authModal }) => {
  await homePage.openHomePage();
  await authModal.openAuthModal();
  await authModal.assertSignInModalHasCorrectView();
});

test('Sign up correct modal has correct view', async ({ homePage, authModal }) => {
  await homePage.openHomePage();
  await authModal.openAuthModal();
  await authModal.openRegisterButton();
  await authModal.assertSignUpModalHasCorrectView();
});
