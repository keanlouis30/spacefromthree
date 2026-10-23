'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

/* DEMO AUTH. Replace with Supabase Auth + Google OAuth:
   supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } })
   See README.md. */
export interface User { name: string; email: string }
interface AuthValue { user: User | null; ready: boolean; signIn: () => void; signOut: () => void }

const Ctx = createContext<AuthValue>({ user: null, ready: false, signIn: () => {}, signOut: () => {} });
const KEY = 'sf3:user';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setUser(JSON.parse(raw) as User);
    } catch { /* storage unavailable */ }
    setReady(true);
  }, []);

  const signIn = useCallback(() => {
    const u: User = { name: 'Demo Drafter', email: 'demo@spacefromthree.ph' };
    setUser(u);
    try { localStorage.setItem(KEY, JSON.stringify(u)); } catch { /* */ }
  }, []);
  const signOut = useCallback(() => {
    setUser(null);
    try { localStorage.removeItem(KEY); } catch { /* */ }
  }, []);

  const value = useMemo(() => ({ user, ready, signIn, signOut }), [user, ready, signIn, signOut]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
