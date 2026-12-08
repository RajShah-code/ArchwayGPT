import { create } from 'zustand';
import useChatStore from './chatStore';

const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  token: localStorage.getItem('token') || null,

  login: (user, token) => {
    // Never carry another account's cached threads into this session.
    useChatStore.getState().reset();
    localStorage.setItem('token', token);
    set({ user, isAuthenticated: true, token });
  },

  logout: () => {
    localStorage.removeItem('token');
    useChatStore.getState().reset();
    set({ user: null, isAuthenticated: false, token: null });
  },

  checkAuth: async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      set({ user: null, isAuthenticated: false, token: null });
      return;
    }
    try {
      const { default: api } = await import('../api/axios');
      const res = await api.get('/auth/profile');
      set({ user: res.data, isAuthenticated: true, token });
    } catch {
      localStorage.removeItem('token');
      set({ user: null, isAuthenticated: false, token: null });
    }
  },
}));

export default useAuthStore;
