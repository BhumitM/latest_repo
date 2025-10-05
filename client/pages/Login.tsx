import { FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { useAuth } from "@/hooks/useAuth";
import { db, auth } from "@/lib/firebase";
import { doc, getDoc, getDocFromCache } from "firebase/firestore";

export default function Login() {
  const navigate = useNavigate();
  const { signInWithGoogle, signInWithEmail, user, isFirebaseEnabled, logout, setRole } =
    useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const routeByRole = async () => {
    const u = auth?.currentUser;
    if (!u) return;
    try {
      const idToken = await u.getIdToken(true);
      const res = await fetch("/api/role", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Failed to retrieve role from server");
      }
      const data = await res.json();
      const role = data.role as string | undefined;

      const mapRole = (r?: string) => {
        switch (r) {
          case "national_admin":
            return "mosje";
          case "state_admin":
            return "state";
          case "ia_manager":
            return "ia";
          case "ea_field":
            return "ea";
          default:
            return null;
        }
      };

      const appRole = mapRole(role);
      if (!appRole) {
        setError("Authorization failed. Your account is not provisioned.");
        await logout();
        return;
      }

      // persist role and navigate
      try {
        setRole(appRole as any);
      } catch (e) {
        console.warn("setRole failed", e);
      }

      switch (role) {
        case "national_admin":
          navigate("/dashboard/national");
          return;
        case "state_admin":
          navigate("/dashboard/state");
          return;
        case "ia_manager":
          navigate("/dashboard/ia");
          return;
        case "ea_field":
          navigate("/dashboard/ea");
          return;
      }
    } catch (err: any) {
      console.error("routeByRole server error", err);
      setError(
        "Authorization failed. Could not verify role. Please ensure you're online and try again.",
      );
      await logout();
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await signInWithEmail(email, password);
      await routeByRole();
    } catch (e) {
      const msg = (e as Error).message || "Failed to sign in";
      setError(msg);
    }
  };

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        await routeByRole();
      } catch (e) {
        console.error("routeByRole error", e);
        setError("Authorization failed. Could not verify role.");
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  return (
    <AppLayout>
      <section className="bg-gradient-to-b from-white to-slate-50">
        <div className="container py-12 grid md:grid-cols-2 gap-10 items-start">
          {/* Panel B: National Administrator Access (Google) - visible only if unauthenticated */}
          <div className="order-2">
            {!user && (
              <div className="max-w-lg mx-auto bg-white shadow-xl border rounded-xl p-6 md:p-8">
                <div className="mb-1 text-xs font-semibold text-slate-600">
                  Ministry Oversight: National Administrator Access Only.
                </div>
                <h2 className="font-bold mb-4">
                  Ministry Oversight: National Administrator
                </h2>
                <button
                  type="button"
                  onClick={async () => {
                    setError("");
                    try {
                      await signInWithGoogle();
                      const ADMIN = (
                        import.meta.env.VITE_ADMIN_EMAIL as string | undefined
                      )?.toLowerCase();
                      const u = auth?.currentUser;
                      const isGoogle = !!u?.providerData?.some(
                        (p) => p?.providerId === "google.com",
                      );
                      if (
                        isGoogle &&
                        ADMIN &&
                        u?.email?.toLowerCase() !== ADMIN
                      ) {
                        setError(
                          "Access Denied: This Google account is not authorized for National oversight.",
                        );
                        await logout();
                        return;
                      }
                      await routeByRole();
                    } catch (e) {
                      const msg =
                        (e as Error).message || "Failed to sign in with Google";
                      setError(msg);
                    }
                  }}
                  className="w-full rounded-md border bg-white text-slate-900 font-semibold py-2 hover:bg-slate-50"
                >
                  Sign in with Google
                </button>
                {error && (
                  <p
                    id="auth-error-message"
                    className="mt-2 text-red-600 text-sm"
                    role="alert"
                  >
                    {error}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Panel A: Operational User Login (Ministry Credentials Only) - visible if unauthenticated */}
          <div className="order-1">
            {!user && (
              <div className="max-w-lg mx-auto bg-white shadow-xl border rounded-xl p-6 md:p-8">
                <h2 className="font-bold mb-4">
                  State, IA, and EA Login (Ministry Credentials Only)
                </h2>
                <form onSubmit={onSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">
                      Official Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                      placeholder="name@agency.gov.in"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                      placeholder="Enter password"
                      required
                    />
                  </div>
                  {error && (
                    <p
                      id="auth-error-message"
                      className="text-red-600 text-sm"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="w-full rounded-md bg-[hsl(var(--primary))] text-white font-semibold py-2 hover:brightness-110"
                  >
                    Sign In
                  </button>
                  <p className="text-xs text-muted-foreground">
                    No self-registration. Accounts are provisioned by
                    administrators.
                  </p>
                </form>
              </div>
            )}

            {user && (
              <div className="max-w-lg mx-auto bg-white shadow-xl border rounded-xl p-6 md:p-8">
                <div className="text-sm">
                  Signed in as{" "}
                  <span className="font-semibold">
                    {user.email || user.displayName}
                  </span>
                </div>
                <div className="mt-3 text-sm text-slate-600">
                  Redirecting based on role claims...
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="sr-only" aria-hidden>
          {/* redirect handled in useEffect */}
        </div>

        <div className="container mt-4">
          <h1 className="text-xl md:text-2xl font-extrabold text-[hsl(var(--primary))] leading-tight">
            PM-AJAY Central Monitoring System - Secure Access
          </h1>
        </div>
      </section>
    </AppLayout>
  );
}
