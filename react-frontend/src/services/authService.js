import api from './api';

export const authService = {
  login: async (usernameOrEmail, password) => {
    const response = await api.post('/Auth/Login', {
      usernameOrEmail,
      password,
    });
    return response.data;
  },

  register: async (userData) => {
    const response = await api.post('/Users', {
      nameSurname: userData.nameSurname,
      username: userData.username,
      email: userData.email,
      password: userData.password,
      passwordConfirm: userData.passwordConfirm,
    });
    return response.data;
  },

  refreshToken: async (refreshToken) => {
    const response = await api.post('/Auth/RefreshTokenLogin', {
      refreshToken,
    });
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },
};
