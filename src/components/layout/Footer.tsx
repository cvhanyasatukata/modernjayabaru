import React from "react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/shared/Logo";
import {
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Paintbrush,
  Building,
  Truck,
  Lock,
  Instagram
} from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-[#1e293b] bg-[#090d16] text-slate-300 font-sans">
      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white p-3 rounded-2xl inline-block shadow-sm">
              <Logo size="md" />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed pr-4">
              <strong>CV Modern Jaya Baru</strong> adalah perusahaan kontraktor umum (General Contractor), renovasi bangunan, pengecatan profesional, dan leveransier pengadaan material konstruksi terpercaya dengan komitmen mutu terbaik dan tepat waktu.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-1.5 text-xs text-orange-400 font-semibold bg-orange-950/60 border border-orange-800/60 px-3 py-1.5 rounded-lg">
                <ShieldCheck className="w-4 h-4" />
                <span>Terdaftar & Berizin Resmi</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold bg-amber-950/60 border border-amber-800/60 px-3 py-1.5 rounded-lg">
                <CheckCircle2 className="w-4 h-4" />
                <span>Garansi Hasil Pekerjaan</span>
              </div>
            </div>
          </div>

          {/* Navigasi Cepat */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 border-l-2 border-orange-500 pl-2.5">
              Navigasi
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-orange-500" /> Home
                </Link>
              </li>
              <li>
                <Link to="/perusahaan" className="text-slate-400 hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-orange-500" /> Perusahaan
                </Link>
              </li>
              <li>
                <Link to="/proyek" className="text-slate-400 hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-orange-500" /> Proyek
                </Link>
              </li>
              <li>
                <Link to="/pelayanan" className="text-slate-400 hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-orange-500" /> Pelayanan
                </Link>
              </li>
              <li>
                <Link to="/karir" className="text-slate-400 hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-orange-500" /> Karir
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-slate-400 hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-orange-500" /> News
                </Link>
              </li>
              <li>
                <Link to="/pajak" className="text-slate-400 hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-orange-500" /> Pajak
                </Link>
              </li>
              <li>
                <Link to="/kontak" className="text-slate-400 hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-orange-500" /> Kontak
                </Link>
              </li>
            </ul>
          </div>

          {/* Layanan Unggulan */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 border-l-2 border-orange-500 pl-2.5">
              Layanan Utama
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="text-slate-400 flex items-start gap-2">
                <Building className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <span>Kontraktor Gedung</span>
              </li>
              <li className="text-slate-400 flex items-start gap-2">
                <Building className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <span>Rancang & Bangun</span>
              </li>
              <li className="text-slate-400 flex items-start gap-2">
                <Building className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <span>Pekerjaan Sipil</span>
              </li>
              <li className="text-slate-400 flex items-start gap-2">
                <Building className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <span>Program Magang</span>
              </li>
            </ul>
          </div>

          {/* Kontak & Lokasi */}
                    <div>
                      <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 border-l-2 border-orange-500 pl-2.5">
                        Kantor & Kontak
                      </h4>
                      <ul className="space-y-3 text-sm text-slate-400">
                        <li className="flex items-start gap-2.5">
                          <MapPin className="w-4 h-4 text-orange-400 mt-1 flex-shrink-0" />
                          <span>Jl. Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <Mail className="w-4 h-4 text-orange-400 flex-shrink-0" />
                          <a href="mailto:cv.modernjaya@gmail.com" className="hover:text-orange-400 transition-colors">
                                                      cv.modernjaya@gmail.com
                                                    </a>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <Clock className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <span className="block text-slate-300 font-medium">Jam Operasional:</span>
                            <span>Senin - Sabtu: 08.30 - 17.30 WIB</span>
                          </div>
                        </li>
                      </ul>
                    </div>
        </div>

        {/* Bottom Bar */}
                <div className="pt-10 mt-10 border-t border-[#1e293b] flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-4">
                  <div className="flex flex-col md:flex-row items-center justify-between w-full gap-4">
                    <p>© {new Date().getFullYear()} <strong>CV MODERN JAYA BARU</strong>. Hak Cipta Dilindungi Undang-Undang.</p>
                    <div className="flex flex-wrap items-center justify-center gap-6">
                      <a
                                              href="https://www.instagram.com/cv.modernjayabaru?stkn=cTg0MWthd2l2cTR6"
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              aria-label="Instagram"
                                              className="w-9 h-9 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 flex items-center justify-center"
                                            >
                                              <Instagram className="w-5 h-5" />
                                            </a>
                      <a
                                              href="https://www.tiktok.com/@cv.modernjayabaru?_r=1&_t=ZS-99imB9RcEVt"
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              aria-label="TikTok"
                                              className="w-9 h-9 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 flex items-center justify-center"
                                            >
                                              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                                <path d="M16.6 3c.4 2.1 1.8 3.7 4.1 3.9v3.1c-1.6 0-3-.5-4.1-1.3v6.6c0 3.7-2.7 6.2-6.1 6.2-3.2 0-5.9-2.5-5.9-5.9 0-3.5 3-6.1 6.6-5.8v3.2c-.3-.1-.6-.1-.9-.1-1.6 0-2.9 1.2-2.9 2.8 0 1.5 1.2 2.7 2.8 2.7 1.7 0 2.9-1.2 2.9-3.1V3h3.5z" />
                                              </svg>
                                            </a>
                      <span className="hover:text-orange-400 cursor-pointer transition-colors">Kebijakan Privasi</span>
                                            <span className="hover:text-orange-400 cursor-pointer transition-colors">Syarat & Ketentuan</span>
                                            <span className="hover:text-orange-400 cursor-pointer transition-colors">Sertifikasi & K3</span>
                                          </div>
                  </div>
                </div>
      </div>
    </footer>
  );
};