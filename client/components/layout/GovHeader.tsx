import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import NavControl from "@/components/ui/NavControl";
import { useAuth } from "@/hooks/useAuth";

function Emblem() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className="h-8 w-8 md:h-10 md:w-10">
      <circle cx="32" cy="32" r="31" fill="hsl(var(--primary))" />
      <circle cx="32" cy="32" r="24" fill="white" />
      <path d="M32 16l4.5 9 9.9 1.4-7.2 7 1.7 9.8L32 38l-8.9 4.7 1.7-9.8-7.2-7 9.9-1.4z" fill="hsl(var(--accent))" />
    </svg>
  );
}

function PMAjayLogo() {
  return (
    <div className="flex items-center gap-2">
      <svg viewBox="0 0 80 24" className="h-6 w-auto" aria-hidden>
        <rect x="0" y="0" width="80" height="24" rx="4" fill="hsl(var(--accent))" />
        <text x="40" y="16" textAnchor="middle" fontFamily="Noto Sans, sans-serif" fontSize="12" fontWeight={700} fill="#000">PM-AJAY</text>
      </svg>
      <span className="sr-only">PM-AJAY</span>
    </div>
  );
}

const NavLink = ({ to, children }: { to: string; children: React.ReactNode }) => {
  const { pathname } = useLocation();
  const active = pathname === to;
  return (
    <Link
      to={to}
      className={cn(
        "px-3 py-2 rounded-md text-sm font-semibold transition-colors",
        active
          ? "bg-white text-[hsl(var(--primary))]"
          : "text-white/90 hover:text-white hover:bg-white/10"
      )}
    >
      {children}
    </Link>
  );
};

function AuthLogout() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  if (!user) return null;
  return (
    <button
      onClick={async () => {
        try {
          await logout();
          navigate('/login');
        } catch (e) {
          console.error('logout failed', e);
        }
      }}
      className="ml-2 inline-flex items-center rounded-md bg-white/10 hover:bg-white/20 px-3 py-2 text-sm font-semibold"
    >
      Logout
    </button>
  );
}

export default function GovHeader() {
  return (
    <header className="w-full border-b bg-[hsl(var(--primary))] text-white">
      <div className="bg-[hsl(var(--accent))] text-black text-xs">
        <div className="container flex items-center justify-between py-1">
          <span className="font-semibold">Government of India • Ministry of Social Justice & Empowerment</span>
          <span>PM-AJAY Central Monitoring System</span>
        </div>
      </div>
      <div className="container flex items-center justify-between py-3 gap-3">
        <div className="flex items-center gap-3">
          <Emblem />
          <div className="h-8 w-px bg-white/30" />
          <PMAjayLogo />
        </div>
        <nav className="flex items-center gap-1 md:gap-2">
          {/* Global back control */}
          <NavControl />
          <NavLink to="/">Home</NavLink>
          {/* show Login only when not signed in */}
          {(() => {
            const { user } = useAuth();
            return !user ? <NavLink to="/login">Login</NavLink> : null;
          })()}
          <a
            href="/dashboard/state"
            className="ml-2 hidden sm:inline-flex items-center rounded-md bg-[hsl(var(--accent))] px-3 py-2 text-sm font-bold text-black shadow hover:brightness-95"
          >
            Review State Annual Action Plans (AAPs)
          </a>
          {/* Logout button when signed in */}
          <AuthLogout />
        </nav>
      </div>
    </header>
  );
}
