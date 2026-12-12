import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('scrapconnect_user') || 'null');
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('scrapconnect_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('scrapconnect_user');
    }
  }, [user]);

  const login = async (loginId, password, role) => {
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', {
        loginId,
        password,
        role,
      });
      setUser(data);
      return { success: true, data };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Login failed',
      };
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);

    try {
      const { data } = await api.post('/auth/register', payload);

      console.log('Register response:', data);

      const registeredUser = data.user || data;

      // ✅ Fixed operator precedence
      if (
        !registeredUser ||
        (!registeredUser.id && !registeredUser.email)
      ) {
        return {
          success: false,
          message:
            'Registration succeeded, but user data was not returned correctly.',
        };
      }

      setUser(registeredUser);
      localStorage.setItem(
        'scrapconnect_user',
        JSON.stringify(registeredUser)
      );

      return { success: true, data: registeredUser };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Registration failed',
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => setUser(null);

  const value = {
    user,
    loading,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;