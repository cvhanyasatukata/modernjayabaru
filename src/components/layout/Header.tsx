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
  ShieldCheck,
  Award,
  FileText
} from "lucide-react";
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
        { label: "Tentang Perusahaan", href: "/perusahaan#tentang", icon: Building2 },
        { label: "Visi & Misi", href: "/perusahaan#visi-misi", icon: ShieldCheck },
        { label: "Legalitas & Sertifikasi", href: "/perusahaan#legalitas", icon: Award },
        { label: "Struktur Organisasi", href: "/perusahaan#struktur", icon: Users },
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
      isActive: location.pathname.startsWith("/news"),
    },
  ];

  return (
    <header className="w-full sticky top-0 z-50 shadow-md font-sans">
      {/* 1. TOP TIER: Dark Navy Announcement Bar */}
      <div className="bg-[#04192b] text-white py-1.5 px-4 sm:px-6 lg:px-8 border-b border-[#0f2c4a]">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          <div className="flex items-center flex-wrap gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#00b4d8] animate-pulse"></span>
            <span className="bg-[#0096c7] text-white font-bold px-2.5 py-0.5 rounded text-[11px] tracking-wide uppercase shadow-sm">
              CV HANYA SATU KATA
            </span>
            <span className="text-[#00b4d8] font-bold">|</span>
            <span className="bg-[#0077b6] text-white font-medium px-2 py-0.5 rounded text-[11px] tracking-wide">
              General Contractor & Leveransier Berpengalaman
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-slate-300 text-[11px]">
            <span className="flex items-center gap-1">
              <span className="text-[#00b4d8] font-semibold">Hotline:</span> +62 812-3456-7890
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-[#90e0ef]">Konstruksi Sipil • Pengadaan Material • Alat Berat</span>
          </div>
        </div>
      </div>

      {/* 2. MIDDLE TIER: White Header with Logo & Contact Details */}
      <div className="bg-white py-3 px-4 sm:px-6 lg:px-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo & Company Title */}
          <Link to="/" className="flex items-center gap-3.5 group">
            {/* Hexagonal HK Emblem */}
            <div className="relative flex-shrink-0 flex flex-col items-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 relative flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm">
                  {/* Hexagon Outline */}
                  <polygon
                    points="50,3 93,25 93,75 50,97 7,75 7,25"
                    fill="#f0f7ff"
                    stroke="#0077b6"
                    strokeWidth="5"
                    strokeLinejoin="round"
                  />
                  <polygon
                    points="50,9 88,28 88,72 50,91 12,72 12,28"
                    fill="none"
                    stroke="#023e8a"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  {/* Letters H K */}
                  <text
                    x="35"
                    y="60"
                    fill="#03045e"
                    fontSize="32"
                    fontWeight="900"
                    fontFamily="Arial, sans-serif"
                    textAnchor="middle"
                  >
                    H
                  </text>
                  <text
                    x="65"
                    y="60"
                    fill="#0077b6"
                    fontSize="32"
                    fontWeight="900"
                    fontFamily="Arial, sans-serif"
                    textAnchor="middle"
                  >
                    K
                  </text>
                </svg>
              </div>
              <span className="text-[7.5px] font-bold text-[#03045e] tracking-tighter uppercase -mt-0.5">
                CV HANYA SATU KATA
              </span>
            </div>

            {/* Brand Text */}
            <div className="flex flex-col">
              <h1 className="text-xl sm:text-2xl md:text-[26px] font-black tracking-tight text-[#0a192f] leading-none uppercase">
                CV HANYA SATU KATA
              </h1>
              <span className="text-[11px] sm:text-xs font-bold text-[#0077b6] tracking-[0.22em] uppercase mt-1">
                CONTRACTOR & LEVERANSIER
              </span>
            </div>
          </Link>

          {/* Right Info Cards (Desktop) */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {/* Email info */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#f0f9ff] border border-[#bae6fd] flex items-center justify-center text-[#0284c7] shadow-sm">
                <Mail className="w-5 h-5 stroke-[1.8]" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[11px] font-bold text-gray-900 tracking-wider uppercase">
                  EMAIL KAMI
                </span>
                <a
                  href="mailto:hanyasatukata@gmail.com"
                  className="text-xs text-gray-600 hover:text-[#0077b6] transition-colors"
                >
                  hanyasatukata@gmail.com
                </a>
              </div>
            </div>

            {/* Kode Pos info */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#f0f9ff] border border-[#bae6fd] flex items-center justify-center text-[#0284c7] shadow-sm">
                <MapPin className="w-5 h-5 stroke-[1.8]" />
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
              <div className="w-10 h-10 rounded-xl bg-[#f0f9ff] border border-[#bae6fd] flex items-center justify-center text-[#0284c7] shadow-sm">
                <Clock className="w-5 h-5 stroke-[1.8]" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[11px] font-bold text-gray-900 tracking-wider uppercase">
                  JAM KERJA
                </span>
                <span className="text-xs text-gray-600">Senin - Sabtu: 08.00 - 17.30</span>
              </div>
            </div>
          </div>

          {/* Mobile hamburger toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* 3. BOTTOM TIER: Dark Navy Main Navigation Bar with Icons & Search Bar */}
      <div className="bg-[#07192f] text-white border-t border-[#112a45]">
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
                        "flex items-center gap-1.5 px-3 py-2 text-xs font-bold tracking-wider transition-colors duration-200 h-full border-b-2 uppercase",
                        item.isActive
                          ? "text-[#00b4d8] border-[#00b4d8] bg-[#0d233e]"
                          : "text-slate-200 hover:text-[#38bdf8] border-transparent hover:bg-[#0c2340]"
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "w-3.5 h-3.5 transition-transform duration-200 text-[#38bdf8]",
                          companyDropdownOpen ? "rotate-180" : ""
                        )}
                      />
                    </button>

                    {/* Dropdown Menu */}
                    {companyDropdownOpen && (
                      <div className="absolute top-full left-0 w-60 bg-[#06182c] border border-[#1e3a5f] rounded-b-lg shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                        {item.dropdownItems?.map((drop) => {
                          const DropIcon = drop.icon;
                          return (
                            <Link
                              key={drop.label}
                              to={drop.href}
                              onClick={() => setCompanyDropdownOpen(false)}
                              className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-200 hover:text-white hover:bg-[#0077b6] transition-colors"
                            >
                              <DropIcon className="w-4 h-4 text-[#38bdf8]" />
                              <span>{drop.label}</span>
                            </Link>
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
                    "flex items-center gap-1.5 px-3 py-2 text-xs font-bold tracking-wider transition-colors duration-200 h-full border-b-2 uppercase",
                    item.isActive
                      ? "text-[#00b4d8] border-[#00b4d8] bg-[#0d233e]"
                      : "text-slate-200 hover:text-[#38bdf8] border-transparent hover:bg-[#0c2340]"
                  )}
                >
                  {Icon && <Icon className="w-4 h-4 text-[#38bdf8]" />}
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
                placeholder="Cari layanan, material..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-56 md:w-64 lg:w-72 bg-[#0d233e]/90 text-xs text-white placeholder-slate-400 pl-3.5 pr-8 py-1.5 rounded border border-[#1e3a5f] focus:outline-none focus:border-[#00b4d8] focus:ring-1 focus:ring-[#00b4d8] transition-all"
              />
              <button
                type="submit"
                aria-label="Cari"
                className="absolute right-2 text-slate-400 hover:text-[#00b4d8] transition"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Mobile active indicator or title if navbar items hidden on tiny screens */}
          <div className="md:hidden flex items-center justify-between w-full">
            <span className="text-xs font-semibold text-[#38bdf8] tracking-wider uppercase">
              {navItems.find((i) => i.isActive)?.label || "MENU UTAMA"}
            </span>
            <form onSubmit={handleSearch} className="relative flex items-center">
              <input
                type="text"
                placeholder="Cari..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-36 bg-[#0d233e] text-[11px] text-white placeholder-slate-400 pl-2.5 pr-7 py-1 rounded border border-[#1e3a5f]"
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
        <div className="lg:hidden bg-[#07192f] border-t border-[#112a45] text-white px-4 py-4 space-y-2 shadow-2xl animate-in slide-in-from-top duration-200">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label}>
                <Link
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2.5 rounded-md text-xs font-bold uppercase transition",
                    item.isActive
                      ? "bg-[#0077b6] text-white"
                      : "text-slate-200 hover:bg-[#0c2340]"
                  )}
                >
                  {Icon && <Icon className="w-4 h-4 text-[#38bdf8]" />}
                  {item.label}
                </Link>
                {item.hasDropdown && (
                  <div className="pl-6 pt-1 space-y-1">
                    {item.dropdownItems?.map((drop) => (
                      <Link
                        key={drop.label}
                        to={drop.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1.5 text-xs text-slate-300 hover:text-white"
                      >
                        • {drop.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-4 mt-4 border-t border-[#1e3a5f] text-xs text-slate-300 space-y-2">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#38bdf8]" />
              <span>hanyasatukata@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#38bdf8]" />
              <span>Kode Pos: 23320</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#38bdf8]" />
              <span>Senin - Sabtu: 08.00 - 17.30</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};