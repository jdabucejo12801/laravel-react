import api from './http/axios';

export interface LoginData { email: string; password: string }
export interface RegisterData { name: string; email: string; password: string; password_confirmation: string }
export interface User { id: number; name: string; email: string; role?: string; is_active?: boolean }

export const AuthService = {
  login: async (data: LoginData) => {
    console.log('🔐 [AuthService] Login attempt:', { email: data.email });
    try {
      const res = await api.post('/login', data);
      console.log('✅ [AuthService] Login response:', res.data);
      if (res.data.data?.token) {
        localStorage.setItem('auth_token', res.data.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.data.user));
        console.log('💾 [AuthService] Token and user saved to localStorage');
      }
      return res.data.data.user as User;
    } catch (error: any) {
      console.error('❌ [AuthService] Login error:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        url: error.config?.url,
      });
      throw error;
    }
  },

  register: async (data: RegisterData) => {
    console.log('📝 [AuthService] Register attempt:', {
      name: data.name,
      email: data.email,
      hasPassword: !!data.password,
      hasPasswordConfirmation: !!data.password_confirmation,
    });
    try {
      const res = await api.post('/register', data);
      console.log('✅ [AuthService] Register response:', res.data);
      if (res.data.data?.token) {
        localStorage.setItem('auth_token', res.data.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.data.user));
        console.log('💾 [AuthService] Token and user saved to localStorage');
      }
      return res.data.data.user as User;
    } catch (error: any) {
      console.error('❌ [AuthService] Register error:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        url: error.config?.url,
        fullError: error,
      });
      throw error;
    }
  },

  logout: async () => {
    console.log('🚪 [AuthService] Logout attempt');
    try {
      await api.post('/logout');
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      console.log('✅ [AuthService] Logout successful');
    } catch (error: any) {
      console.error('❌ [AuthService] Logout error:', error);
      throw error;
    }
  },

  me: async () => {
    console.log('👤 [AuthService] Fetching current user');
    try {
      const res = await api.get('/user');
      console.log('✅ [AuthService] User data:', res.data);
      return res.data.data as User;
    } catch (error: any) {
      console.error('❌ [AuthService] Fetch user error:', error);
      throw error;
    }
  },
};
