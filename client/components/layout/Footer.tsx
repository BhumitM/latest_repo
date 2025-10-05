export default function Footer() {
  return (
    <footer className="mt-16 border-t">
      <div className="container py-8 text-sm text-muted-foreground flex flex-col md:flex-row items-center justify-between gap-4">
        <p>
          © {new Date().getFullYear()} PM-AJAY • Ministry of Social Justice & Empowerment
        </p>
        <nav className="flex items-center gap-4">
          <a href="#adarsh" className="hover:text-foreground">Adarsh Gram</a>
          <a href="#gia" className="hover:text-foreground">GIA</a>
          <a href="#hostel" className="hover:text-foreground">Hostel</a>
        </nav>
      </div>
    </footer>
  );
}
