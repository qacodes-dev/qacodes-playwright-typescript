/**
 * Data factories generate unique, randomised values per call so parallel test
 * workers never collide on shared identifiers or form inputs.
 */

const firstNames = ['Alice', 'Bob', 'Carol', 'Dave', 'Eve', 'Frank', 'Grace', 'Hank'];
const lastNames = ['Smith', 'Jones', 'Williams', 'Brown', 'Taylor', 'Davis', 'Wilson', 'Moore'];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)] as T;
}

export function randomCheckoutInfo(): {
  firstName: string;
  lastName: string;
  postalCode: string;
} {
  const postalCode = String(10000 + Math.floor(Math.random() * 89999));
  return {
    firstName: pick(firstNames),
    lastName: pick(lastNames),
    postalCode,
  };
}

export function uniqueEmail(): string {
  return `qa+${Date.now()}@example.com`;
}
