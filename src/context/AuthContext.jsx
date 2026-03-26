import { createContext, useContext, useState, useEffect } from 'react';
import { storage, generateId } from '../utils/storage';
import { validateSignUpForm, validateLoginForm } from '../utils/validation';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load current user from localStorage on mount
    const user = storage.getCurrentUser();
    setCurrentUser(user);
    setLoading(false);
  }, []);

  const signUp = (formData) => {
    // Validate form
    const errors = validateSignUpForm(formData);
    if (Object.keys(errors).length > 0) {
      return { success: false, errors };
    }

    // Check if user already exists
    const users = storage.getUsers();
    const existingUser = users.find(u => u.email === formData.email);
    
    if (existingUser) {
      return { 
        success: false, 
        errors: { email: 'Email already registered' } 
      };
    }

    // Create new user
    const newUser = {
      id: generateId(),
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      password: formData.password, // In production, hash this!
      role: formData.role
    };

    users.push(newUser);
    storage.setUsers(users);

    return { success: true, user: newUser };
  };

  const login = (formData) => {
    // Validate form
    const errors = validateLoginForm(formData);
    if (Object.keys(errors).length > 0) {
      return { success: false, errors };
    }

    // Find user
    const users = storage.getUsers();
    const user = users.find(
      u => u.email === formData.email && u.password === formData.password
    );

    if (!user) {
      return { 
        success: false, 
        errors: { general: 'Invalid email or password' } 
      };
    }

    // Set current user
    storage.setCurrentUser(user);
    setCurrentUser(user);

    return { success: true, user };
  };

  const logout = () => {
    storage.removeCurrentUser();
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    loading,
    signUp,
    login,
    logout,
    isAuthenticated: !!currentUser,
    isStaff: currentUser?.role === 'Staff',
    isGuest: currentUser?.role === 'Guest'
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
