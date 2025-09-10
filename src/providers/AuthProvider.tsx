// components/AuthProvider.tsx
// A client component that listens to Supabase auth events and updates the Zustand store.

'use client';

import { useEffect, useMemo } from "react";
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { createClient } from '@/util/supabase/supabaseClient';
import { AuthState } from "@/util/types";

interface AuthProviderProps {
  children: React.ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const setAuth = useAuthStore((state: AuthState) => state.setAuth);
  const router = useRouter();
  const supabase = createClient()

  useEffect(() => {
    // Listen for auth state changes from Supabase
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      // Update Zustand store with the new session
      setAuth(session);

      // Handle navigation based on auth state changes
      if (event === 'SIGNED_OUT') {
        router.push('/login');
      }
    });

    // Cleanup the subscription on component unmount
    return () => {
      subscription.unsubscribe();
    };
  }, [setAuth, router, supabase.auth]);

  return <>{children}</>;
}
