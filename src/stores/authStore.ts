import { create } from "zustand";
import { AuthState } from "@/util/types";

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  user: null,
  isAuthenticated: false,
  setAuth: (session) =>
    set({
      session,
      user: session?.user ?? null,
      isAuthenticated: !!session,
    }),
  clearAuth: () =>
    set({
      session: null,
      user: null,
      isAuthenticated: false,
    }),
}));
