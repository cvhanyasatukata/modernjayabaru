import React from "react";
import { Link } from "react-router-dom";
import {
  Paintbrush,
  Building2,
  HardHat,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  Sparkles
} from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-orange-50/70 via-white to-white py-16 lg:py-24 border-b border-orange-100/60 font-sans">
      {/* Dynamic Background Geometry */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-200/40 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-24 w-80 h-80 bg-amber-200/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-red-100/40 rounded-full blur-2xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 border border-orange-200 text-orange-800 text-xs font-bold tracking-wide shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              <span>KONTRAKTOR UMUM, RENOVASI & PENGECATAN PROFESIONAL</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0f172a] leading-[1.15]">
              Wujudkan Bangunan Impian & Finishing Berkualitas Bersama{" "}
              <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-red-600 bg-clip-text text-transparent underline decoration-orange-400 decoration-wavy decoration-2">
                CV Modern Jaya Baru
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Mitra terpercaya untuk proyek konstruksi sipil, renovasi hunian & komersial, pengecatan premium bergaransi, serta pengadaan material dan leveransier dengan standar pengerjaan presisi dan tepat waktu.
            </p>

            {/* Value Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white/80 backdrop-blur-sm border border-orange-100 p-2.5 rounded-xl shadow-sm">
                <Paintbrush className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span>Pengecatan Presisi</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white/80 backdrop-blur-sm border border-orange-100 p-2.5 rounded-xl shadow-sm">
                <HardHat className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span>Tenaga Ahli K3</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white/80 backdrop-blur-sm border border-orange-100 p-2.5 rounded-xl shadow-sm">
                <ShieldCheck className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span>Garansi Hasil Kerja</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-4">
              <Link
                to="/pelayanan"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-bold px-7 py-3.5 text-sm uppercase tracking-wider shadow-lg shadow-orange-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <span>Lihat Layanan Kami</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/6281234567890?text=Halo%20CV%20Modern%20Jaya%20Baru,%20saya%20ingin%20konsultasi%20proyek"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border-2 border-orange-500 bg-white hover:bg-orange-50 text-orange-600 font-bold px-6 py-3.5 text-sm uppercase tracking-wider transition-all"
              >
                <PhoneCall className="w-4 h-4 text-orange-600" />
                <span>Konsultasi & RAB Gratis</span>
              </a>
            </div>
          </div>

          {/* Right Hero Image Card */}
          <div className="lg:col-span-5 relative">
            {/* Main Visual Container */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
              <img
                src="https://images.unsplash.com/photo-1541888946425-d0fbb186156f?w=1000&q=80"
                alt="Konstruksi dan Pengecatan Modern"
                className="w-full h-80 sm:h-96 object-cover"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* Overlay Badge Bottom */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-orange-200/60 shadow-lg flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white shadow-md">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-[#0f172a] leading-tight">
                      CV Modern Jaya Baru
                    </h4>
                    <p className="text-[11px] text-orange-600 font-semibold">
                      General Contractor & Leveransier
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-black text-orange-600 block leading-none">100+</span>
                  <span className="text-[10px] text-slate-500 font-medium">Proyek Sukses</span>
                </div>
              </div>
            </div>

            {/* Floating Top-Right Badge */}
            <div className="absolute -top-4 -right-2 bg-gradient-to-r from-orange-600 to-red-600 text-white px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 text-xs font-bold animate-bounce">
              <CheckCircle2 className="w-4 h-4" />
              <span>Hasil Rapi & Bergaransi</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};