import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Global auth store using Zustand.
 * The `persist` middleware saves the token and user to localStorage
 * so the user stays logged in after a page refresh.
 */
export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      user: null,
      // Call this after a successful login or register
      setAuth: (token, user) => set({ token, user }),
      // Call this to log out — clears token and user from memory and localStorage
      logout: () => set({ token: null, user: null }),
    }),
    { name: 'auth-storage' } // localStorage key
  )
);
