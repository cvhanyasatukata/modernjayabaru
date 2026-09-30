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
  ShieldCheck,
  LogOut,
  Globe,
  ArrowRight,
  Target,
  Network,
  FileText,
  Award,
  MapPin,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export const AdminNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);

  const navItems = [
    {
      label: "HOME",
      href: "/admin/dashboard",
      icon: Home,
      isActive: location.pathname === "/admin/dashboard",
    },
    {
          label: "PERUSAHAAN",
          href: "/admin/perusahaan",
          hasDropdown: true,
          isActive: location.pathname.startsWith("/admin/perusahaan"),
          dropdownItems: [
                                                { label: "Profil Perusahaan", href: "/admin/perusahaan#profil", icon: Building2 },
                                                { label: "Visi & Misi", href: "/admin/perusahaan#visi-misi", icon: Target },
                                                { label: "Struktur Organisasi", href: "/admin/perusahaan#struktur", icon: Network },
                                              ],
        },
    {
      label: "PROYEK",
      href: "/admin/proyek",
      icon: FolderGit2,
      isActive: location.pathname.startsWith("/admin/proyek"),
    },
    {
      label: "PELAYANAN",
      href: "/admin/pelayanan",
      icon: Truck,
      isActive: location.pathname.startsWith("/admin/pelayanan"),
    },
    {
      label: "KARIR",
      href: "/admin/karir",
      icon: Users,
      isActive: location.pathname.startsWith("/admin/karir"),
    },
    {
          label: "NEWS",
          href: "/admin/news",
          icon: Newspaper,
          isActive: location.pathname.startsWith("/admin/news"),
        },
        {
                  label: "PAJAK",
                  href: "/admin/pajak",
                  icon: FileText,
                  isActive: location.pathname.startsWith("/admin/pajak"),
                },
                {
                  label: "KONTAK",
                  href: "/admin/kontak",
                  icon: MapPin,
                  isActive: location.pathname.startsWith("/admin/kontak"),
                },
              ];

  return (
    <nav className="bg-[#0f172a] text-white border-t border-[#1e293b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Nav links */}
          <div className="hidden md:flex items-center gap-1 sm:gap-2 h-full">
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

            {/* Admin Actions */}
            <div className="flex items-center gap-2 ml-4 pl-4 border-l border-[#334155]">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("/admin/public-login")}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg border-orange-200 text-orange-600 hover:bg-orange-50"
              >
                <Globe className="w-4 h-4" />
                <span className="text-sm font-medium">Panel Publik</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate("/admin/login")}
                className="p-1.5 rounded-lg hover:bg-orange-50"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Mobile active indicator */}
          <div className="md:hidden flex items-center justify-between w-full">
            <span className="text-xs font-semibold text-orange-400 tracking-wider uppercase">
              {navItems.find((i) => i.isActive)?.label || "MENU UTAMA"}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/admin/login")}
              className="p-1.5 rounded-lg hover:bg-orange-50"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};