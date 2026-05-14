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
  checkAuth: () => {
    // In a real app, this would verify the token with the backend
    const token = localStorage.getItem('token');
    if (token) {
      set({ isAuthenticated: true, token });
    }
  }
}));

export default useAuthStore;
