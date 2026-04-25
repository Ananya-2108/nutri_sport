import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../utils/localStorageDB';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = db.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const users = db.getUsers();
    const foundUser = users.find(u => u.email === email && u.password === password);
    if (foundUser) {
      db.setCurrentUser(foundUser);
      setUser(foundUser);
      return true;
    }
    return false;
  };

  const signup = (userData) => {
    const users = db.getUsers();
    if (users.find(u => u.email === userData.email)) {
      return { success: false, message: 'Email already exists' };
    }
    db.saveUser(userData);
    db.setCurrentUser(userData);
    setUser(userData);
    return { success: true };
  };

  const logout = () => {
    db.logout();
    setUser(null);
  };

  const updateUser = (data) => {
    const updatedUser = { ...user, ...data };
    db.saveUser(updatedUser);
    db.setCurrentUser(updatedUser);
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updateUser }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
