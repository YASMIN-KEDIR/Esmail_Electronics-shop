import React, { createContext, useContext, useState, useEffect } from 'react';
import { DEMO_USERS } from '../constants';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('electro_user');
    return saved ? JSON.parse(saved) : DEMO_USERS[0]; // Default to Owner for full visibility
  });

  const [notification, setNotification] = useState(null);

  const switchRole = (roleId) => {
    const targetUser = DEMO_USERS.find(u => u.role === roleId) || DEMO_USERS[0];
    setCurrentUser(targetUser);
    localStorage.setItem('electro_user', JSON.stringify(targetUser));
    notify(`Switched active profile to ${targetUser.name} (${targetUser.role})`, 'info');
  };

  const notify = (message, type = 'success') => {
    setNotification({ id: Date.now(), message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  return (
    <AuthContext.Provider value={{ currentUser, setCurrentUser, switchRole, notification, notify }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
