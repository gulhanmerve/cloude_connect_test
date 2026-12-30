import { users } from '../data/users';
import { expect, test } from '../fixtures/test';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('a valid user sees the product list', { tag: '@smoke' }, async ({ page, loginPage, header }) => {
    await loginPage.login(users.standard);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(header.title).toHaveText('Products');
  });

  const rejectedLogins = [
    { title: 'a wrong password', username: users.standard, password: 'wrong', error: 'Username and password do not match any user in this service' },
    { title: 'an unknown user', username: 'nobody', password: 'secret_sauce', error: 'Username and password do not match any user in this service' },
    { title: 'a locked out user', username: users.lockedOut, password: 'secret_sauce', error: 'Sorry, this user has been locked out.' },
    { title: 'an empty username', username: '', password: 'secret_sauce', error: 'Username is required' },
    { title: 'an empty password', username: users.standard, password: '', error: 'Password is required' },
  ];

  for (const { title, username, password, error } of rejectedLogins) {
    test(`${title} is rejected`, async ({ page, loginPage }) => {
      await loginPage.login(username, password);

      await expect(loginPage.error).toContainText(error);
      await expect(page).not.toHaveURL(/inventory\.html/);
    });
  }

  test('the error message can be closed', async ({ loginPage }) => {
    await loginPage.login(users.standard, 'wrong');
    await expect(loginPage.error).toBeVisible();

    await loginPage.closeErrorButton.click();

    await expect(loginPage.error).toBeHidden();
  });
});

test.describe('Session', () => {
  test('the product list cannot be opened without login', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');

    await expect(loginPage.error).toContainText("You can only access '/inventory.html' when you are logged in.");
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('logout ends the session', async ({ page, loggedIn, header, loginPage }) => {
    await header.logout();
    await expect(loginPage.loginButton).toBeVisible();

    await page.goto('/inventory.html');
    await expect(loginPage.loginButton).toBeVisible();
  });
});
