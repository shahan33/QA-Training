import { test, expect, APIRequestContext } from '@playwright/test';

/**
 * Session 8 - API testing with Playwright's `request` fixture.
 * API docs: https://restful-booker.herokuapp.com/apidoc/index.html
 * Run:  npm run check:s08
 */

const API = 'https://restful-booker.herokuapp.com';

const newBooking = () => ({
  firstname: 'QA',
  lastname: `Trainee${Date.now()}`,
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: '2027-01-10', checkout: '2027-01-15' },
  additionalneeds: 'Breakfast',
});

// Reusable helpers
async function getToken(request: APIRequestContext): Promise<string> {
  const res = await request.post(`${API}/auth`, {
    data: { username: 'admin', password: 'password123' },
  });
  expect(res.status()).toBe(200);
  const body = await res.json();
  return body.token;
}

async function createBooking(request: APIRequestContext) {
  const res = await request.post(`${API}/booking`, {
    data: newBooking(),
    headers: { Accept: 'application/json' },
  });
  expect(res.ok()).toBeTruthy();
  return (await res.json()) as { bookingid: number; booking: ReturnType<typeof newBooking> };
}

test('1. health check: GET /ping returns 201', async ({ request }) => {
  const res = await request.get(`${API}/ping`);
  expect(res.status()).toBe(201);
});

test('2. auth: valid credentials return a token', async ({ request }) => {
  const token = await getToken(request);
  expect(typeof token).toBe('string');
  expect(token.length).toBeGreaterThan(5);
});

test('3. auth (negative): wrong password returns "Bad credentials" and no token', async ({ request }) => {
  // TODO: POST /auth with a wrong password. Check the status code, body.reason and that body.token is undefined.
  // QUESTION: what status code did you get? Is it the one you expected? Write your answer in a comment.
  throw new Error('TODO: test 3');
});

test('4. create: POST /booking returns the booking we sent', async ({ request }) => {
  // TODO: POST newBooking() to /booking (headers: Accept: application/json).
  // Check: status, body.bookingid is a number, body.booking equals what you sent (hint: toEqual).
  throw new Error('TODO: test 4');
});

test('5. read: GET /booking/{id} returns the created booking', async ({ request }) => {
  // TODO: Use createBooking(request), then GET /booking/{id}. Check status 200 and 3 fields.
  throw new Error('TODO: test 5');
});

test('6. update with token: PUT changes the booking', async ({ request }) => {
  // TODO: getToken + createBooking, then PUT with header  Cookie: `token=${token}`  and a new totalprice. Check the response.
  throw new Error('TODO: test 6');
});

test('7. update WITHOUT token is forbidden (403)', async ({ request }) => {
  // TODO: Same PUT but without the Cookie header. Expect 403.
  throw new Error('TODO: test 7');
});

test('8. delete: booking is gone afterwards (404)', async ({ request }) => {
  // TODO: DELETE with the token cookie, then GET the same id and expect 404.
  // QUESTION: what status code does DELETE return? Is that correct REST behaviour?
  throw new Error('TODO: test 8');
});

test('9. negative: booking without firstname should be rejected with 4xx', async ({ request }) => {
  // TODO: POST a booking WITHOUT firstname. A good API returns 400.
  // Run it. If the API returns something else, that is a DEFECT: write a short bug report in a comment
  // and mark the test with  test.fail(true, 'Known defect: ...')  so the suite stays green.
  throw new Error('TODO: test 9');
});
