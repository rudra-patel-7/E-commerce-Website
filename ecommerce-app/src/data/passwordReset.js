// Forgot password (demo mode, localStorage).
//
// There is no email server yet, so the reset code is returned to the page and
// shown on screen. With a backend, the same code would be emailed instead and
// never shown. Everything else (expiry, limited attempts, one use) works the
// way the real thing will.

import { readUsers, writeUsers } from './users';

export const RESETS_KEY = 'shopease-password-resets';

export const CODE_MINUTES = 10;
export const MAX_ATTEMPTS = 5;
export const MIN_PASSWORD_LENGTH = 6;

const fail = (message) => ({ success: false, message });

const cleanEmail = (email) => String(email || '').trim().toLowerCase();

const readResets = () => {
  try {
    const value = JSON.parse(localStorage.getItem(RESETS_KEY) || '{}');
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
};

const writeResets = (resets) => {
  localStorage.setItem(RESETS_KEY, JSON.stringify(resets));
};

// A random 6 digit code.
const makeCode = () => {
  const random = globalThis.crypto && globalThis.crypto.getRandomValues
    ? globalThis.crypto.getRandomValues(new Uint32Array(1))[0]
    : Math.floor(Math.random() * 4294967296);

  return String(100000 + (random % 900000));
};

// Step 1: the person gives an email and gets a code (a new code replaces the old one).
export const requestReset = (email) => {

  const address = cleanEmail(email);

  if (!address) return fail('Enter your email address.');

  const account = readUsers().find(user => user.email.toLowerCase() === address);

  if (!account) return fail('No account was found with this email.');

  if (account.role === 'admin') {
    return fail('The admin password can only be changed from Admin Panel > Settings.');
  }

  if (account.blocked) {
    return fail('This account has been blocked. Please contact support.');
  }

  const code = makeCode();

  writeResets({
    ...readResets(),
    [address]: {
      code,
      expiresAt: Date.now() + CODE_MINUTES * 60 * 1000,
      attempts: 0
    }
  });

  return { success: true, code, role: account.role, minutes: CODE_MINUTES };
};

// Step 2: the code and the new password.
export const resetPassword = ({ email, code, newPassword }) => {

  const address = cleanEmail(email);

  if (String(newPassword || '').length < MIN_PASSWORD_LENGTH) {
    return fail(`The new password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
  }

  const resets = readResets();
  const record = resets[address];

  if (!record) return fail('Please request a new code first.');

  const removeRecord = () => {
    const { [address]: removed, ...others } = resets;

    writeResets(others);

    return removed;
  };

  if (Date.now() > record.expiresAt) {
    removeRecord();
    return fail('This code has expired. Please request a new one.');
  }

  if (String(code || '').trim() !== record.code) {
    const attempts = record.attempts + 1;

    if (attempts >= MAX_ATTEMPTS) {
      removeRecord();
      return fail('Too many wrong attempts. Please request a new code.');
    }

    writeResets({ ...resets, [address]: { ...record, attempts } });

    return fail(`That code is not correct. ${MAX_ATTEMPTS - attempts} attempt(s) left.`);
  }

  const users = readUsers();
  const account = users.find(user => user.email.toLowerCase() === address);

  if (!account || account.role === 'admin') return fail('Account not found.');

  writeUsers(
    users.map(user =>
      user.email.toLowerCase() === address ? { ...user, password: newPassword } : user
    )
  );

  // A code works only once.
  removeRecord();

  return { success: true, role: account.role };
};