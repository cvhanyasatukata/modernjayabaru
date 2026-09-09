import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, PhoneCall } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden py-16 lg:py-24 font-sans">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-left text-white">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/30 border border-orange-400/50 text-white text-xs font-bold tracking-wide shadow-sm backdrop-blur-sm">
              <span>KONTRAKTOR UMUM, RENOVASI & PENGECATAN PROFESIONAL</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.15]">
              Wujudkan Bangunan Impian & Finishing Berkualitas Bersama{" "}
              <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-red-400 bg-clip-text text-transparent">
                CV Modern Jaya Baru
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-gray-200 leading-relaxed font-normal">
              Mitra terpercaya untuk proyek konstruksi sipil, renovasi hunian & komersial, pengecatan premium bergaransi, serta pengadaan material dan leveransier dengan standar pengerjaan presisi dan tepat waktu.
            </p>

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
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border-2 border-orange-500 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-bold px-6 py-3.5 text-sm uppercase tracking-wider transition-all"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Konsultasi & RAB Gratis</span>
              </a>
            </div>
          </div>

          {/* Right Hero Image Card - Logo & Tagline Overlay */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 backdrop-blur-sm">
              <div className="bg-gradient-to-br from-orange-600/90 to-amber-600/90 p-8 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
                <div className="w-24 h-24 mb-6 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-amber-400 rounded-xl flex items-center justify-center">
                    <span className="text-3xl font-black text-white">MJB</span>
                  </div>
                </div>
                <h2 className="text-3xl font-black text-white mb-2">CV Modern Jaya Baru</h2>
                <p className="text-orange-100 text-sm mb-6">Solusi Konstruksi Terbaik untuk Masa Depan Anda</p>
                
                <div className="w-full max-w-xs mx-auto space-y-3">
                  <div className="flex items-center justify-center gap-2 text-white text-sm">
                    <span className="w-2 h-2 bg-orange-300 rounded-full"></span>
                    <span>Konstruksi Berkualitas</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-white text-sm">
                    <span className="w-2 h-2 bg-orange-300 rounded-full"></span>
                    <span>Pengecatan Profesional</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-white text-sm">
                    <span className="w-2 h-2 bg-orange-300 rounded-full"></span>
                    <span>Material & Leveransier</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};