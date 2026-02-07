import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      try {
       
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUser({ username: payload[Object.keys(payload).find(k => k.includes('name') || k === 'sub')] || 'User' });
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Token decode error:', error);
        authService.logout();
      }
    }
    setLoading(false);
  }, []);

  const login = async (usernameOrEmail, password) => {
    try {
      const response = await authService.login(usernameOrEmail, password);
      const tokenData = response.token || response.Token;
      
      if (tokenData) {
        const accessToken = tokenData.accessToken || tokenData.AccessToken;
        const refreshToken = tokenData.refreshToken || tokenData.RefreshToken;
        
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
        
        const payload = JSON.parse(atob(accessToken.split('.')[1]));
        const username = payload[Object.keys(payload).find(k => k.includes('name') || k === 'sub')] || 'User';
        
        setUser({ username });
        setIsAuthenticated(true);
        return { success: true };
      } else {
        const message = response.message || response.Message || 'Giriş başarısız';
        return { success: false, message };
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.Message || 
                          'Giriş yapılırken bir hata oluştu';
      return {
        success: false,
        message: errorMessage,
      };
    }
  };

  const register = async (userData) => {
    try {
      const response = await authService.register(userData);
      const succeeded = response.succeeded || response.Succeeded;
      const message = response.message || response.Message || 'Kayıt başarısız';
      
      if (succeeded) {
        return { success: true, message };
      } else {
        return { success: false, message };
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.Message || 
                          'Kayıt olurken bir hata oluştu';
      return {
        success: false,
        message: errorMessage,
      };
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  const isAdmin = () => {
    return isAuthenticated && !!localStorage.getItem('accessToken');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        login,
        register,
        logout,
        isAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
