export type Customer = { firstName: string; lastName: string; postalCode: string };

const FIRST = ['Ayesha', 'Bilal', 'Hina', 'Omar', 'Sana', 'Usman'];
const LAST = ['Khan', 'Raza', 'Malik', 'Butt', 'Qureshi', 'Sheikh'];

function pick<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

// Return a customer with a random first name, random last name and a random 5-digit postal code.
export function randomCustomer(): Customer {
   return {
    firstName: pick(FIRST),
    lastName: pick(LAST),
    postalCode: String(Math.floor(Math.random() * 90000) + 10000)
  };
  // TODO: use pick(FIRST), pick(LAST) and a random 5-digit postal code (10000-99999) as a string
  //throw new Error('TODO: randomCustomer');
}

// Unique value per run - useful for emails, usernames, booking names.
export function uniqueId(prefix = 'qa'): string {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
}
