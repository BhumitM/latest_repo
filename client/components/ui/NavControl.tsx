import { useLocation, useNavigate } from "react-router-dom";

export default function NavControl() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const canGoBack = typeof window !== "undefined" && window.history.length > 1;

  if (pathname === "/") return null;

  const isCloseRoute = pathname.startsWith("/project/");

  const onClick = () => {
    if (canGoBack) navigate(-1);
    else navigate("/");
  };

  const base = "inline-flex items-center justify-center rounded-md border border-white/30 bg-white/10 p-2 text-white hover:bg-white/20";

  return isCloseRoute ? (
    <button onClick={onClick} className={base} aria-label="Close">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    </button>
  ) : (
    <button onClick={onClick} className={`${base} gap-2 px-3`} aria-label="Go back">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 18l-6-6 6-6" />
      </svg>
      <span className="hidden sm:inline">Back</span>
    </button>
  );
}
