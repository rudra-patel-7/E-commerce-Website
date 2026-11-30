// Everything the admin panel can read or change.

import { PRODUCTS_KEY, getAllProducts, getSellerProducts } from './products';
import { ORDER_STATUS, getOrders } from './orders';
import { readUsers, writeUsers } from './users';

const sameId = (a, b) => String(a) === String(b);

const fail = (message) => ({ success: false, message });

// Customers and sellers only, and never the password.
export const getManagedUsers = () =>
  readUsers()
    .filter(account => account.role !== 'admin')
    // eslint-disable-next-line no-unused-vars
    .map(({ password, ...safeAccount }) => safeAccount);

export const setUserBlocked = (userId, blocked) => {
  const users = readUsers();
  const target = users.find(account => sameId(account.id, userId));

  if (!target) return fail('Account not found.');
  if (target.role === 'admin') return fail('An admin account cannot be blocked.');

  writeUsers(
    users.map(account =>
      sameId(account.id, userId) ? { ...account, blocked } : account
    )
  );

  return { success: true };
};

// Deleting a seller also removes all of that seller's products.
// Past orders are kept so order history stays correct.
export const deleteUserAccount = (userId) => {
  const users = readUsers();
  const target = users.find(account => sameId(account.id, userId));

  if (!target) return fail('Account not found.');
  if (target.role === 'admin') return fail('An admin account cannot be deleted.');

  if (target.role === 'seller') {
    removeSellerProducts(product => !sameId(product.sellerId, userId));
  }

  writeUsers(users.filter(account => !sameId(account.id, userId)));

  return { success: true };
};

// Keep only the raw seller products that pass the test.
const removeSellerProducts = (keep) => {
  // eslint-disable-next-line no-useless-assignment
  let saved = [];

  try {
    const value = JSON.parse(localStorage.getItem(PRODUCTS_KEY) || '[]');
    saved = Array.isArray(value) ? value : [];
  } catch {
    saved = [];
  }

  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(saved.filter(keep)));
};

// Only seller products can be removed. Demo products are part of the code.
export const deleteProductAsAdmin = (productId) => {
  const exists = getSellerProducts().some(product => sameId(product.id, productId));

  if (!exists) return fail('This product cannot be deleted.');

  removeSellerProducts((product) => !sameId(product.id, productId));

  return { success: true };
};

export const getAdminStats = () => {
  const accounts = getManagedUsers();
  const orders = getOrders();

  let revenue = 0;
  let pending = 0;

  orders.forEach(order => {
    order.items.forEach(item => {
      const amount = item.price * item.quantity;

      if (item.status === ORDER_STATUS.DELIVERED) {
        revenue += amount;
      } else if (item.status !== ORDER_STATUS.CANCELLED) {
        pending += amount;
      }
    });
  });

  return {
    customers: accounts.filter(account => account.role === 'customer').length,
    sellers: accounts.filter(account => account.role === 'seller').length,
    blocked: accounts.filter(account => account.blocked).length,
    products: getAllProducts().length,
    orders: orders.length,
    revenue,
    pending
  };
};

export const changeAdminPassword = (adminId, currentPassword, newPassword) => {
  const users = readUsers();
  const admin = users.find(
    account => sameId(account.id, adminId) && account.role === 'admin'
  );

  if (!admin) return fail('Admin account not found.');
  if (admin.password !== currentPassword) return fail('Current password is wrong.');
  if (newPassword.length < 8) return fail('New password must be at least 8 characters.');
  if (newPassword === currentPassword) return fail('New password must be different.');

  writeUsers(
    users.map(account =>
      sameId(account.id, adminId) ? { ...account, password: newPassword } : account
    )
  );

  return { success: true };
};