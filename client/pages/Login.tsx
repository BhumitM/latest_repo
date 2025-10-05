import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { useAuth, UserRole } from "@/hooks/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const { setRole, signInWithGoogle, user, isFirebaseEnabled } = useAuth();
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRoleLocal] = useState<UserRole>(null);
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!role) {
      setError("Please select a user role to continue.");
      return;
    }
    // Simulated auth success
    setRole(role);
    const routes: Record<Exclude<UserRole, null>, string> = {
      mosje: "/dashboard/national",
      state: "/dashboard/state",
      district: "/dashboard/district",
      ia: "/dashboard/ia",
      ea: "/dashboard/ea",
    };
    navigate(routes[role]);
  };

  return (
    <AppLayout>
      <section className="bg-gradient-to-b from-white to-slate-50">
        <div className="container py-12 grid md:grid-cols-2 gap-10 items-center">
          <div className="order-2 md:order-1">
            <div className="max-w-lg mx-auto bg-white shadow-xl border rounded-xl p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-full bg-[hsl(var(--primary))]"></div>
                <div className="font-bold">Login with Role-based Access</div>
              </div>
              <form onSubmit={onSubmit} className="space-y-4">
                {isFirebaseEnabled && (
                  <div>
                    <button
                      type="button"
                      onClick={async () => {
                        setError("");
                        try {
                          await signInWithGoogle();
                          navigate('/dashboard/national');
                        } catch (e) {
                          const msg = (e as Error).message || "Failed to sign in with Google";
                          setError(msg);
                        }
                      }}
                      className="w-full mb-2 rounded-md border bg-white text-slate-900 font-semibold py-2 hover:bg-slate-50"
                    >
                      Continue with Google
                    </button>
                    {user && (
                      <div className="text-xs text-slate-600">Signed in as <span className="font-semibold">{user.displayName || user.email}</span></div>
                    )}
                    <div className="relative my-4">
                      <div className="absolute inset-0 flex items-center" aria-hidden="true">
                        <div className="w-full border-t" />
                      </div>
                      <div className="relative flex justify-center text-xs">
                        <span className="bg-white px-2 text-slate-500">or continue with role-based access</span>
                      </div>
                    </div>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-semibold mb-1">User ID</label>
                  <input
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    className="w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))]"
                    placeholder="Enter User ID"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))]"
                    placeholder="Enter Password"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Select User Role</label>
                  <select
                    value={role ?? ""}
                    onChange={(e) => setRoleLocal((e.target.value || null) as UserRole)}
                    className="w-full rounded-md border px-3 py-2 bg-white"
                  >
                    <option value="">Choose Role</option>
                    <option value="mosje">MoSJE (Ministry Oversight)</option>
                    <option value="state">State/UT Nodal Officer</option>
                    <option value="district">District/DL-PACC Nodal Officer</option>
                    <option value="ia">Implementing Agency (IA)</option>
                    <option value="ea">Executing Agency (EA)</option>
                  </select>
                </div>
                {error && (
                  <p className="text-red-600 text-sm" role="alert">{error}</p>
                )}
                <button
                  type="submit"
                  className="w-full rounded-md bg-[hsl(var(--accent))] text-black font-semibold py-2 hover:brightness-95"
                >
                  Continue
                </button>
                <p className="text-xs text-muted-foreground">
                  Role controls route access. If Firebase is configured, Google Sign-In is also supported.
                </p>
              </form>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h1 className="text-3xl md:text-4xl font-extrabold text-[hsl(var(--primary))] leading-tight">
              PM-AJAY Central Monitoring System (IDPMS)
            </h1>
            <p className="mt-4 text-slate-700 max-w-prose">
              Secure role-based access controls (RBAC) ensure oversight and tailored access for Ministry, State/UT, Implementing and Executing Agencies.
            </p>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[hsl(var(--accent))]"></span> MoSJE → National Governance Dashboard</li>
              <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[hsl(var(--accent))]"></span> State/UT Officer → State Performance Dashboard</li>
              <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[hsl(var(--accent))]"></span> IA → IA Project Management Dashboard</li>
              <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[hsl(var(--accent))]"></span> EA → EA Work Order & Submission Panel</li>
            </ul>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
