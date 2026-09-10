import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, PhoneCall } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative w-full font-sans">
      {/* Full Image - No Cropping */}
      <div className="relative w-full">
        <img
          src="/hero-bg.png"
          alt="CV Modern Jaya Baru - Solusi Konstruksi Terbaik"
          className="w-full h-auto block"
        />

        {/* Content Overlay at Top of Image */}
        <div className="absolute bottom-4 left-4 sm:left-8 right-4 sm:right-8 z-10">
          <div className="lg:col-span-7 space-y-4 text-left text-white">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/30 border border-orange-400/50 text-white text-xs font-bold tracking-wide shadow-sm backdrop-blur-sm">
              <span>KONTRAKTOR UMUM, RENOVASI & PENGECATAN PROFESIONAL</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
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
        </div>
      </div>
    </section>
  );
};