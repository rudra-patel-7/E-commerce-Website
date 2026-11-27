// Account storage shared by login, registration and the admin panel (demo mode, localStorage).

export const USERS_KEY = 'shopease-users';

// Demo admin account. It is created automatically the first time the site runs.
// Change the password from Admin Panel > Settings after the first login.
export const DEFAULT_ADMIN = {
  id: 1,
  name: 'ShopEase Admin',
  email: 'rudra@shopease.com',
  password: 'rudra@123',
  role: 'admin'
};

export const readUsers = () => {
  try {
    const value = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

export const writeUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const ensureAdminAccount = () => {
  const users = readUsers();

  if (!users.some(account => account.role === 'admin')) {
    writeUsers([...users, DEFAULT_ADMIN]);
  }
};