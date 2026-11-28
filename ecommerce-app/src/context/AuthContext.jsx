/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useEffect, useState } from 'react';
import { ensureAdminAccount, readUsers } from '../data/users';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('shopease-user');

    if (!savedUser) return null;

    const sessionUser = JSON.parse(savedUser);

    // The admin may have deleted or blocked this account since the last visit.
    const account = readUsers().find(
      item => String(item.id) === String(sessionUser.id)
    );

    if (!account || account.blocked) {
      localStorage.removeItem('shopease-user');
      return null;
    }

    return sessionUser;
  });

  // The login is saved in localStorage, which all tabs of this browser share.
  // When another tab logs in, logs out or switches account, follow it so
  // this tab never keeps showing an old, different account.
  useEffect(() => {
    const syncLogin = (event) => {
      if (event.key !== null && event.key !== 'shopease-user') return;

      try {
        const savedUser = localStorage.getItem('shopease-user');
        setUser(savedUser ? JSON.parse(savedUser) : null);
      } catch {
        setUser(null);
      }
    };

    window.addEventListener('storage', syncLogin);

    return () => window.removeEventListener('storage', syncLogin);
  }, []);

  // Common registration function
  const createAccount = (accountData) => {
    ensureAdminAccount();

    const users = JSON.parse(
      localStorage.getItem('shopease-users') || '[]'
    );

    const email = accountData.email.trim().toLowerCase();

    const existingUser = users.find(
      u => u.email.toLowerCase() === email
    );

    if (existingUser) {
      return {
        success: false,
        message: 'Email already registered!'
      };
    }

    const newUser = {
      id: Date.now(),
      ...accountData,
      email,
    };

    users.push(newUser);

    localStorage.setItem(
      'shopease-users',
      JSON.stringify(users)
    );

    const loggedInUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      storeName: newUser.storeName || ''
    };

    setUser(loggedInUser);

    localStorage.setItem(
      'shopease-user',
      JSON.stringify(loggedInUser)
    );

    return { success: true };
  };

  // Customer Registration
  const register = (name, email, password) => {
    return createAccount({
      name,
      email,
      password,
      role: 'customer'
    });
  };

  // Seller Registration
  const registerSeller = (sellerData) => {
    return createAccount({
      ...sellerData,
      role: 'seller'
    });
  };

  // Login
  const login = (email, password, expectedRole) => {
    ensureAdminAccount();

    const users = JSON.parse(
      localStorage.getItem('shopease-users') || '[]'
    );

    const foundUser = users.find(
      u =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password
    );

    if (!foundUser) {
      return {
        success: false,
        message: 'Invalid email or password!'
      };
    }

    // The password matched, so it is safe to say which login page to use.
    if (expectedRole === 'admin' && foundUser.role !== 'admin') {
      return {
        success: false,
        message: 'This is not an admin account.'
      };
    }

    if (expectedRole && foundUser.role !== expectedRole) {
      const messages = {
        seller: 'This is a seller account. Please use Seller Login.',
        admin: 'This is an admin account. Please use Admin Login.',
        customer: 'This is a customer account. Please use Customer Login.'
      };

      return {
        success: false,
        message: messages[foundUser.role]
      };
    }

    if (foundUser.blocked) {
      return {
        success: false,
        message: 'This account has been blocked. Please contact support.'
      };
    }

    const loggedInUser = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      role: foundUser.role,
      storeName: foundUser.storeName || ''
    };

    setUser(loggedInUser);

    localStorage.setItem(
      'shopease-user',
      JSON.stringify(loggedInUser)
    );

    return { success: true, role: foundUser.role };
  };

  // Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('shopease-user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        register,
        registerSeller,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;