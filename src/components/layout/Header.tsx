import { useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

export const Header = () => {
  const location = useLocation();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/perusahaan", label: "Perusahaan" },
    { href: "/proyek", label: "Proyek" },
    { href: "/pelayanan", label: "Pelayanan" },
    { href: "/karir", label: "Karir" },
    { href: "/news", label: "News" },
  ];

  return (
    <header className="border-b border-gray-200 bg-white/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
            <svg
              className="w-6 h-6 text-primary"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.21L7 14.14 2 9.27l6.91-1.02L12 2z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-primary">Corporia</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "text-gray-700 hover:text-primary transition-colors",
                location.pathname === link.href && "text-primary font-medium"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button className="md:hidden text-gray-700 hover:text-primary" aria-label="Open menu">
          <svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
      </div>
    </header>
  );
};