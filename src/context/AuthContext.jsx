import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

/** Estado simples de sessão. O login real será ligado ao authService quando o contrato existir. */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const value = useMemo(() => ({ user, isAuthenticated: Boolean(user), setUser }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de AuthProvider.');
  return ctx;
}
