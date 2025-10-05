import { useLocation, useNavigate } from "react-router-dom";

export default function BackButton() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const canGoBack = typeof window !== "undefined" && window.history.length > 1;

  if (pathname === "/") return null;

  return (
    <button
      onClick={() => (canGoBack ? navigate(-1) : navigate("/"))}
      className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-3 py-2 text-sm font-semibold text-white hover:bg-white/20"
      aria-label="Go back"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 18l-6-6 6-6" />
      </svg>
      Back
    </button>
  );
}
