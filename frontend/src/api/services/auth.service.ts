import api from './http/axios';

export interface LoginData { email: string; password: string }
export interface User { id: number; name: string; email: string }

export const AuthService = {
  login: async (data: LoginData) => {
    const res = await api.post('/login', data);
    if (res.data.token) localStorage.setItem('token', res.data.token);
    return res.data.user as User;
  },

  logout: async () => {
    await api.post('/logout');
    localStorage.removeItem('token');
  },

  me: async () => {
    const res = await api.get('/user');
    return res.data as User;
  },
};
