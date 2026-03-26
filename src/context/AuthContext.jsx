import { createContext, useState, useEffect, useContext } from 'react';
import { toast } from 'react-toastify';
import { authService } from '../services/api';

export const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const savedUser = await authService.getCurrentUser();
      if (savedUser) setUser(savedUser);
      setLoading(false);
    };
    initAuth();
  }, []);

  const signup = async (userData) => {
    try {
      const data = await authService.signup(userData);
      authService.setCurrentUser(data);
      setUser(data);
      toast.success('Account created successfully!');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create account');
      return false;
    }
  };

  const login = async (email, password) => {
    try {
      const data = await authService.login(email, password);
      authService.setCurrentUser(data);
      setUser(data);
      toast.success(`Welcome back, ${data.name}!`);
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Invalid email or password');
      return false;
    }
  };

  const logout = async () => {
    await authService.setCurrentUser(null);
    setUser(null);
    toast.info('Logged out');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAdmin: user?.role === 'admin', 
      authenticated: !!user,
      login, 
      signup, 
      logout,
      loading 
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
