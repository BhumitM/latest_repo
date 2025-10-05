import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type UserRole = "mosje" | "state" | "district" | "ia" | "ea" | null;

type AuthContextType = {
  role: UserRole;
  setRole: (r: UserRole) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<UserRole>(null);

  useEffect(() => {
    const saved = sessionStorage.getItem("pm-ajay-role") as UserRole | null;
    if (saved) setRoleState(saved);
  }, []);

  const setRole = (r: UserRole) => {
    if (r) sessionStorage.setItem("pm-ajay-role", r);
    else sessionStorage.removeItem("pm-ajay-role");
    setRoleState(r);
  };

  const logout = () => setRole(null);

  const value = useMemo(() => ({ role, setRole, logout }), [role]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
