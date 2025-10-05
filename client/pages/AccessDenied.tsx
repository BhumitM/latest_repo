import AppLayout from "@/components/layout/AppLayout";
import { Link } from "react-router-dom";

export default function AccessDenied() {
  return (
    <AppLayout>
      <section className="container py-16">
        <div className="max-w-lg mx-auto text-center rounded-xl border bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-extrabold text-[hsl(var(--primary))]">
            Access Denied
          </h1>
          <p className="mt-3 text-slate-700">
            Your account is not authorized for this system or required role
            claims are missing.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            If you believe this is an error, contact the system administrator.
          </p>
          <div className="mt-6">
            <Link
              to="/login"
              className="inline-flex items-center rounded-md bg-[hsl(var(--accent))] px-4 py-2 font-semibold text-black hover:brightness-95"
            >
              Return to Login
            </Link>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
