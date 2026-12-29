import { test, expect } from '@playwright/test';
import users from '../data/users.json';

/**
 * Session 6 - Part A: data-driven login tests.
 * ONE test body runs once per row in data/users.json.
 * Task 1: finish the loop body.  Task 2: ADD 2 rows of your own to data/users.json.
 */

for (const user of users) {
  const label = user.username || '(empty username)';

  test(`login: ${label} / ${user.password || '(empty password)'}`, async ({ page }) => {
    // TODO: open the page and log in with user.username and user.password

    if (user.canLogin) {
      // TODO: assert the URL contains inventory.html
    } else {
      // TODO: assert the error message contains user.error
      // TODO: assert the URL does NOT contain inventory.html  (hint: expect(page).not.toHaveURL(...))
    }
    throw new Error('TODO: delete this line when the test body is written');
  });
}
