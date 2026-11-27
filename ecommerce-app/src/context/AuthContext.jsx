import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('shopease-user');
    return savedUser ? JSON.parse(savedUser) : null;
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
    if (expectedRole && foundUser.role !== expectedRole) {
      return {
        success: false,
        message: foundUser.role === 'seller'
          ? 'This is a seller account. Please use Seller Login.'
          : 'This is a customer account. Please use Customer Login.'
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