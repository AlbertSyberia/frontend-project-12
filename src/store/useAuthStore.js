import { create } from 'zustand';

export const useAuthStore = create((set) => ({
    token: null,
    username: null,

    setAuth: ({ token, username }) => set({ token, username }),
    endSession: () => set({ token: null, username: null }),
}));