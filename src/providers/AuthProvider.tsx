'use client';

import { useEffect, useMemo, useState } from "react";
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { createClient } from '@/util/supabase/supabaseClient';
import { AuthState } from "@/util/types";

interface AuthProviderProps {
  children: React.ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const { setAuth, isLoading } = useAuthStore((state: AuthState) => ({
    setAuth: state.setAuth,
    isLoading: state.isLoading,
  }));
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []); // Memoize Supabase client

  useEffect(() => {
    // Fetch initial session
    const getInitialSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setAuth(session); // This will also set isLoading to false
    };

    getInitialSession();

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
  }, [setAuth, router, supabase]);

  if (isLoading) {
    // Optionally render a loading spinner or skeleton here
    return <div>Loading authentication...</div>;
  }

  return <>{children}</>;
}
