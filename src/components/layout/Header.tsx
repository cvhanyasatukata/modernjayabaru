import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  ChevronDown,
  Building2,
  FolderGit2,
  Truck,
  Users,
  Newspaper,
  Search,
  Mail,
  MapPin,
  Clock,
  Menu,
  X,
  Phone,
  Target,
  Sparkles,
  Network,
  FileText,
  Award,
  Image,
} from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { cn } from "@/lib/utils";

export const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/proyek?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navItems = [
    {
      label: "HOME",
      href: "/",
      icon: Home,
      isActive: location.pathname === "/",
    },
    {
              label: "PERUSAHAAN",
              href: "/perusahaan",
              hasDropdown: true,
              isActive: location.pathname.startsWith("/perusahaan"),
              dropdownItems: [
                      { label: "Profil Perusahaan", href: "/perusahaan#profil", icon: Building2 },
                      { label: "Visi & Misi", href: "/perusahaan#visi-misi", icon: Target },
                      { label: "Struktur Organisasi", href: "/perusahaan#struktur", icon: Network },
                    ],
            },
    {
      label: "PROYEK",
      href: "/proyek",
      icon: FolderGit2,
      isActive: location.pathname.startsWith("/proyek"),
    },
    {
              label: "PELAYANAN",
              href: "/pelayanan",
              icon: Truck,
              isActive: location.pathname.startsWith("/pelayanan"),
            },
    {
      label: "KARIR",
      href: "/karir",
      icon: Users,
      isActive: location.pathname.startsWith("/karir"),
    },
    {
          label: "NEWS",
          href: "/news",
          icon: Newspaper,
          hasDropdown: true,
          isActive: location.pathname.startsWith("/news"),
          dropdownItems: [
            { label: "CSR", href: "/news?category=CSR", icon: Users },
            { label: "Kegiatan", href: "/news?category=Kegiatan", icon: Newspaper },
            { label: "Galeri", href: "/news?category=Galeri", icon: Image },
          ],
        },
    {
      label: "PAJAK",
      href: "/pajak",
      icon: FileText,
      isActive: location.pathname.startsWith("/pajak"),
    },
    {
      label: "KONTAK",
      href: "/kontak",
      icon: Phone,
      isActive: location.pathname.startsWith("/kontak"),
    },
  ];

  return (
    <header className="w-full sticky top-0 z-50 shadow-md font-sans">
      {/* 1. TOP TIER: Dark Charcoal / Slate Announcement Bar */}
      <div className="bg-[#0f172a] text-white py-1.5 px-4 sm:px-6 lg:px-8 border-b border-[#1e293b]">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          <div className="flex items-center flex-wrap gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse"></span>
            <span className="bg-gradient-to-r from-orange-600 to-amber-500 text-white font-black px-2.5 py-0.5 rounded text-[11px] tracking-wide uppercase shadow-sm">
              CV MODERN JAYA BARU
            </span>
            <span className="text-orange-400 font-bold">|</span>
            <span className="bg-[#1e293b] border border-orange-500/40 text-orange-200 font-medium px-2 py-0.5 rounded text-[11px] tracking-wide">
              General Contractor, Renovasi, Pengecatan & Leveransier
            </span>
          </div>
        </div>
      </div>

      {/* 2. MIDDLE TIER: Crisp White Header with Logo & Contact Details */}
      <div className="bg-white py-2 sm:py-3 px-4 sm:px-6 lg:px-8 border-b border-orange-100">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Official CV Modern Jaya Baru Logo */}
          <Link to="/" className="flex items-center gap-3">
            <Logo size="md" />
          </Link>

          {/* Right Info Cards (Desktop) */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {/* Email info */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 shadow-sm">
                <Mail className="w-5 h-5 stroke-[2]" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[11px] font-bold text-gray-900 tracking-wider uppercase">
                  EMAIL KAMI
                </span>
                <a
                                  href="mailto:cv.modernjaya@gmail.com"
                                  className="text-xs text-gray-600 hover:text-orange-600 transition-colors font-medium"
                                >
                                  cv.modernjaya@gmail.com
                                </a>
              </div>
            </div>

            {/* Kode Pos info */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 shadow-sm">
                <MapPin className="w-5 h-5 stroke-[2]" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[11px] font-bold text-gray-900 tracking-wider uppercase">
                  KODE POS
                </span>
                <span className="text-xs text-gray-600 font-medium">23320</span>
              </div>
            </div>

            {/* Jam Kerja info */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 shadow-sm">
                <Clock className="w-5 h-5 stroke-[2]" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[11px] font-bold text-gray-900 tracking-wider uppercase">
                  JAM KERJA
                </span>
                <span className="text-xs text-gray-600 font-medium">Senin - Sabtu: 08.30 - 17.30 WIB</span>
              </div>
            </div>
          </div>

          {/* Mobile hamburger toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-700 transition"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* 3. BOTTOM TIER: Dark Slate Main Navigation Bar with Orange Accents */}
      <div className="bg-[#0f172a] text-white border-t border-[#1e293b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-12">
          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-1 sm:gap-2 h-full">
            {navItems.map((item) => {
                          if (item.hasDropdown) {
                            return (
                              <div
                                key={item.label}
                                className="relative h-full flex items-center"
                                onMouseEnter={() => setCompanyDropdownOpen(true)}
                                onMouseLeave={() => setCompanyDropdownOpen(false)}
                              >
                                <button
                                  onClick={() => navigate(item.href)}
                                  className={cn(
                                    "flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold tracking-wider transition-all duration-200 h-full border-b-2 uppercase",
                                    item.isActive
                                      ? "text-orange-400 border-orange-500 bg-[#1e293b]"
                                      : "text-slate-200 hover:text-orange-400 border-transparent hover:bg-[#1e293b]/70"
                                  )}
                                >
                                  {item.label}
                                  <ChevronDown
                                    className={cn(
                                      "w-3.5 h-3.5 transition-transform duration-200 text-orange-400",
                                      companyDropdownOpen ? "rotate-180" : ""
                                    )}
                                  />
                                </button>
            
                                {/* Dropdown Menu */}
                                {companyDropdownOpen && (
                                                                                                  <div className="absolute top-full left-0 w-64 bg-[#0f172a] border border-[#334155] rounded-b-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                                                                                                    {item.dropdownItems?.map((drop) => {
                                                                                                                                                                          const DropIcon = drop.icon;
                                                                                                                                                                          const isExternal = drop.href.startsWith("http");
                                                                                                                                                                          return (
                                                                                                                                                                                                                                                                                                                                                      <a
                                                                                                                                                                                                                                                                                                                                                        key={drop.label}
                                                                                                                                                                                                                                                                                                                                                        href={drop.href}
                                                                                                                                                                                                                                                                                                                                                        target={isExternal ? "_blank" : undefined}
                                                                                                                                                                                                                                                                                                                                                        rel={isExternal ? "noopener noreferrer" : undefined}
                                                                                                                                                                                                                                                                                                                                                        onClick={() => setCompanyDropdownOpen(false)}
                                                                                                                                                                                                                                                                                                                                                        className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-200 hover:text-white hover:bg-orange-600 transition-colors"
                                                                                                                                                                                                                                                                                                                                                      >
                                                                                                                                                                                                                                                                                                                                                        <DropIcon className="w-4 h-4 text-orange-400" />
                                                                                                                                                                                                                                                                                                                                                        <span className="font-medium">{drop.label}</span>
                                                                                                                                                                                                                                                                                                                                                      </a>
                                                                                                                                                                                                                                                                                                                                                    );
                                                                                                                                                                        })}
                                                                                                  </div>
                                                                                                )}
                              </div>
                            );
                          }

              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  className={cn(
                    "flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold tracking-wider transition-all duration-200 h-full border-b-2 uppercase",
                    item.isActive
                      ? "text-orange-400 border-orange-500 bg-[#1e293b]"
                      : "text-slate-200 hover:text-orange-400 border-transparent hover:bg-[#1e293b]/70"
                  )}
                >
                  {Icon && <Icon className="w-4 h-4 text-orange-400" />}
                  <span>{item.label}</span>
                </Link>
              );
            })}

          </nav>

          {/* Right Search Input */}
          <form
            onSubmit={handleSearch}
            className="hidden sm:flex items-center relative my-auto py-1"
          >
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Cari layanan, material, proyek..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-56 md:w-64 lg:w-72 bg-[#1e293b] text-xs text-white placeholder-slate-400 pl-3.5 pr-8 py-1.5 rounded-lg border border-[#334155] focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
              />
              <button
                type="submit"
                aria-label="Cari"
                className="absolute right-2 text-slate-400 hover:text-orange-400 transition"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Mobile active indicator */}
          <div className="md:hidden flex items-center justify-between w-full">
            <span className="text-xs font-semibold text-orange-400 tracking-wider uppercase">
              {navItems.find((i) => i.isActive)?.label || "MENU UTAMA"}
            </span>
            <form onSubmit={handleSearch} className="relative flex items-center">
              <input
                type="text"
                placeholder="Cari..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-36 bg-[#1e293b] text-[11px] text-white placeholder-slate-400 pl-2.5 pr-7 py-1 rounded-lg border border-[#334155]"
              />
              <button type="submit" className="absolute right-2 text-slate-400">
                <Search className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0f172a] border-t border-[#1e293b] text-white px-4 py-4 space-y-2 shadow-2xl animate-in slide-in-from-top duration-200">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label}>
                <Link
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-bold uppercase transition",
                    item.isActive
                      ? "bg-orange-600 text-white"
                      : "text-slate-200 hover:bg-[#1e293b]"
                  )}
                >
                  {Icon && <Icon className="w-4 h-4 text-orange-400" />}
                  {item.label}
                </Link>
                {item.hasDropdown && (
                                                  <div className="pl-6 pt-1 space-y-1">
                                                    {item.dropdownItems?.map((drop) => {
                                                      const isExternal = drop.href.startsWith("http");
                                                      return isExternal ? (
                                                        <a
                                                          key={drop.label}
                                                          href={drop.href}
                                                          target="_blank"
                                                          rel="noopener noreferrer"
                                                          onClick={() => setMobileMenuOpen(false)}
                                                          className="block py-1.5 text-xs text-slate-300 hover:text-orange-400"
                                                        >
                                                          • {drop.label}
                                                        </a>
                                                      ) : (
                                                        <Link
                                                          key={drop.label}
                                                          to={drop.href}
                                                          onClick={() => setMobileMenuOpen(false)}
                                                          className="block py-1.5 text-xs text-slate-300 hover:text-orange-400"
                                                        >
                                                          • {drop.label}
                                                        </Link>
                                                      );
                                                    })}
                                                  </div>
                                                )}
              </div>
            );
          })}

          <div className="pt-4 mt-4 border-t border-[#1e293b] text-xs text-slate-300 space-y-2">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-orange-400" />
              <span>cv.modernjaya@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-orange-400" />
              <span>Kode Pos: 23320</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange-400" />
              <span>Senin - Sabtu: 08.30 - 17.30 WIB</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
