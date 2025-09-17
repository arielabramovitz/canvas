import { create } from "zustand";
import { AuthState } from "@/util/types";

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  user: null,
  isAuthenticated: false,
  isLoading: true, // Initialize isLoading to true
  setAuth: (session) =>
    set({
      session,
      user: session?.user ?? null,
      isAuthenticated: !!session,
      isLoading: false, // Set to false once auth state is determined
    }),
  clearAuth: () =>
    set({
      session: null,
      user: null,
      isAuthenticated: false,
      isLoading: false, // Set to false once auth state is cleared
    }),
}));
