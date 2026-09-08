import React from "react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/shared/Logo";
import {
  Mail,
  MapPin,
  Clock,
  Phone,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Paintbrush,
  Building,
  Truck
} from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-[#1e293b] bg-[#090d16] text-slate-300 font-sans">
      {/* Top Banner Callout */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 text-white py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="bg-white/20 text-white font-bold text-xs uppercase px-3 py-1 rounded-full inline-block mb-2 backdrop-blur-sm">
              Konsultasi Proyek & Estimasi Gratis
            </span>
            <h3 className="text-2xl md:text-3xl font-black tracking-tight">
              Ingin Memulai Proyek Konstruksi atau Renovasi?
            </h3>
            <p className="text-orange-100 text-sm mt-1">
              Hubungi tim ahli CV Modern Jaya Baru untuk survei lokasi dan rancangan anggaran biaya (RAB).
            </p>
          </div>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-orange-600 hover:bg-orange-50 font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5 text-sm uppercase tracking-wide flex-shrink-0"
          >
            <Phone className="w-4 h-4 text-orange-600" />
            Hubungi Kami Sekarang
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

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
                  <ArrowRight className="w-3.5 h-3.5 text-orange-500" /> Profil Perusahaan
                </Link>
              </li>
              <li>
                <Link to="/proyek" className="text-slate-400 hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-orange-500" /> Portofolio Proyek
                </Link>
              </li>
              <li>
                <Link to="/pelayanan" className="text-slate-400 hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-orange-500" /> Layanan & Jasa
                </Link>
              </li>
              <li>
                <Link to="/karir" className="text-slate-400 hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-orange-500" /> Karir & Mitra
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-slate-400 hover:text-orange-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-orange-500" /> Berita & Artikel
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
                <span>Konstruksi Bangunan Baru</span>
              </li>
              <li className="text-slate-400 flex items-start gap-2">
                <Paintbrush className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <span>Pengecatan Interior & Eksterior</span>
              </li>
              <li className="text-slate-400 flex items-start gap-2">
                <Building className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <span>Renovasi Rumah & Gedung</span>
              </li>
              <li className="text-slate-400 flex items-start gap-2">
                <Truck className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <span>Leveransier Material Bangunan</span>
              </li>
              <li className="text-slate-400 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <span>Waterproofing & Atap Rumah</span>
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
                <span>Jl. Raya Utama No. 88, Kode Pos 23320, Indonesia</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-orange-400 flex-shrink-0" />
                <a href="mailto:modernjayabaru@gmail.com" className="hover:text-orange-400 transition-colors">
                  modernjayabaru@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-orange-400 flex-shrink-0" />
                <a href="tel:+6281234567890" className="hover:text-orange-400 transition-colors">
                  +62 812-3456-7890
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="block text-slate-300 font-medium">Jam Operasional:</span>
                  <span>Senin - Sabtu: 08.00 - 17.30 WIB</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 mt-10 border-t border-[#1e293b] flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} <strong>CV MODERN JAYA BARU</strong>. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex gap-6">
            <span className="hover:text-orange-400 cursor-pointer transition-colors">Kebijakan Privasi</span>
            <span className="hover:text-orange-400 cursor-pointer transition-colors">Syarat & Ketentuan</span>
            <span className="hover:text-orange-400 cursor-pointer transition-colors">Sertifikasi & K3</span>
          </div>
        </div>
      </div>
    </footer>
  );
};