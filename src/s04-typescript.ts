/**
 * Session 4 - TypeScript for testers
 * Complete each function. Then run:  npm run check:s04
 * All 8 checks green = exercise done.
 */

// ---------- 1. Variables and strings ----------
// Return the full name with one space between first and last name.
// fullName('Sara', 'Khan') -> 'Sara Khan'
export function fullName(first: string, last: string): string {
  // TODO: write your code here, then delete the next line
  throw new Error('TODO: fullName not written yet');
}

// ---------- 2. Conditions (remember Week 1: quantity must be 1 to 10) ----------
// Return true only for whole numbers from 1 to 10.
export function isValidQuantity(quantity: number): boolean {
  // TODO: write your code here, then delete the next line
  throw new Error('TODO: isValidQuantity not written yet');
}

// ---------- 3. Business rule ----------
// Shipping is FREE (0) when subtotal is 100 or more, otherwise 5.
export function shippingCost(subtotal: number): number {
  // TODO: write your code here, then delete the next line
  throw new Error('TODO: shippingCost not written yet');
}

// ---------- 4. Boundary values as code ----------
// For a valid range min..max return [min-1, min, max, max+1]
// boundaryValues(1, 10) -> [0, 1, 10, 11]
export function boundaryValues(min: number, max: number): number[] {
  // TODO: write your code here, then delete the next line
  throw new Error('TODO: boundaryValues not written yet');
}

// ---------- 5. Arrays and loops ----------
export type TestResult = { name: string; status: 'passed' | 'failed' | 'skipped' };

// Count how many results have status 'failed'. Use a for...of loop.
export function countFailed(results: TestResult[]): number {
  // TODO: write your code here, then delete the next line
  throw new Error('TODO: countFailed not written yet');
}

// Return the names of the failed tests, in the same order.
export function failedNames(results: TestResult[]): string[] {
  // TODO: write your code here, then delete the next line
  throw new Error('TODO: failedNames not written yet');
}

// ---------- 6. JSON (this is what an API response looks like) ----------
// The input is a JSON *string* like:
// {"page":1,"data":[{"id":1,"email":"a@shop.com","active":true}, ...]}
// Parse it and return the emails of ACTIVE users only.
export function activeUserEmails(jsonText: string): string[] {
  // TODO: write your code here, then delete the next line
  throw new Error('TODO: activeUserEmails not written yet');
}

// ---------- 7. async / await ----------
// fakeApiGetUser pretends to be a slow API (it is already written - do not change it).
export function fakeApiGetUser(id: number): Promise<{ id: number; name: string }> {
  return new Promise((resolve) => setTimeout(() => resolve({ id, name: `User ${id}` }), 50));
}

// Call fakeApiGetUser and return ONLY the name, in UPPER CASE.
// You must use await, otherwise you get a Promise instead of the user.
export async function getUserNameUpper(id: number): Promise<string> {
  // TODO: write your code here, then delete the next line
  throw new Error('TODO: getUserNameUpper not written yet');
}
