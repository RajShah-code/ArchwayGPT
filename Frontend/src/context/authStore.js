import { create } from 'zustand';

const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  token: localStorage.getItem('token') || null,
  login: (userData, token) => {
    localStorage.setItem('token', token);
    set({ user: userData, isAuthenticated: true, token });
  },
  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, isAuthenticated: false, token: null });
  },
  checkAuth: async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const { default: api } = await import('../api/axios');
        const res = await api.get('/auth/profile');
        set({ user: res.data, isAuthenticated: true, token });
      } catch {
        localStorage.removeItem('token');
        set({ user: null, isAuthenticated: false, token: null });
      }
    } else {
      set({ user: null, isAuthenticated: false, token: null });
    }
  }
}));

export default useAuthStore;
