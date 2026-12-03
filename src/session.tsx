import { createContext, useContext, useState, ReactNode } from 'react';

type Role = 'patron' | 'companion' | 'steward' | null;

interface Session {
  role: Role;
  email: string | null;
  setSession: (role: Role, email: string | null) => void;
  clear: () => void;
}

const SessionContext = createContext<Session>({ role: null, email: null, setSession: () => {}, clear: () => {} });

export function SessionProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>(null);
  const [email, setEmail] = useState<string | null>(null);

  const setSession = (r: Role, e: string | null) => {
    setRole(r);
    setEmail(e);
  };

  const clear = () => {
    setRole(null);
    setEmail(null);
  };

  return (
    <SessionContext.Provider value={{ role, email, setSession, clear }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  return useContext(SessionContext);
}
