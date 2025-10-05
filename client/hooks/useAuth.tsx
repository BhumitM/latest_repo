import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { auth, googleProvider, isFirebaseEnabled } from "@/lib/firebase";
import { onAuthStateChanged, signInWithPopup, signOut, type User as FirebaseUser } from "firebase/auth";

export type UserRole = "mosje" | "state" | "district" | "ia" | "ea" | null;

type AuthContextType = {
  role: UserRole;
  setRole: (r: UserRole) => void;
  logout: () => void;
  user: FirebaseUser | null;
  signInWithGoogle: () => Promise<void>;
  isFirebaseEnabled: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<UserRole>(null);
  const [user, setUser] = useState<FirebaseUser | null>(null);

  useEffect(() => {
    const saved = sessionStorage.getItem("pm-ajay-role") as UserRole | null;
    if (saved) setRoleState(saved);
  }, []);

  useEffect(() => {
    if (!isFirebaseEnabled || !auth) return;
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  const setRole = (r: UserRole) => {
    if (r) sessionStorage.setItem("pm-ajay-role", r);
    else sessionStorage.removeItem("pm-ajay-role");
    setRoleState(r);
  };

  const logout = async () => {
    setRole(null);
    if (auth && user) {
      await signOut(auth);
    }
  };

  const signInWithGoogle = async () => {
    if (!isFirebaseEnabled || !auth || !googleProvider) {
      throw new Error("Firebase auth is not configured. Please provide Firebase env variables.");
    }
    await signInWithPopup(auth, googleProvider);
  };

  const value = useMemo(
    () => ({ role, setRole, logout, user, signInWithGoogle, isFirebaseEnabled }),
    [role, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
