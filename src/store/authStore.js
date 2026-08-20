import { create } from 'zustand';

export const useAuthStore = create((set) => {
  const storedToken = localStorage.getItem('ducanhshop_token');
  const storedUser = localStorage.getItem('ducanhshop_user');

  let initialUser = null;
  try {
    initialUser = storedUser ? JSON.parse(storedUser) : null;
  } catch (e) {
    initialUser = null;
  }

  // Handle unauthorized event from Axios interceptor
  window.addEventListener('auth:unauthorized', () => {
    set({ token: null, user: null, isAuthenticated: false });
    window.location.href = '/login';
  });

  return {
    token: storedToken,
    user: initialUser,
    isAuthenticated: !!storedToken,

    login: (token, user) => {
      localStorage.setItem('ducanhshop_token', token);
      localStorage.setItem('ducanhshop_user', JSON.stringify(user));
      set({ token, user, isAuthenticated: true });
    },

    logout: () => {
      localStorage.removeItem('ducanhshop_token');
      localStorage.removeItem('ducanhshop_user');
      set({ token: null, user: null, isAuthenticated: false });
    },
  };
});
