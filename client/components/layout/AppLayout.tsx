import GovHeader from "./GovHeader";
import Footer from "./Footer";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid grid-rows-[auto_1fr_auto]">
      <GovHeader />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
