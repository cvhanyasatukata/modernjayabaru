import React from "react";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  title?: string;
  subtitle?: string;
  description?: string;
  imageUrl?: string;
  buttonText?: string;
  buttonLink?: string;
}

export const Hero = ({
  title = "Selamat Datang di CV Modern Jaya Baru",
  subtitle = "General Contractor & Leveransier Terpercaya",
  description = "",
  imageUrl = "/hero-bg.png",
  buttonText = "Hubungi Kami",
  buttonLink = "/kontak",
}: HeroProps) => {
  return (
    <section className="relative w-full font-sans">
      {/* Full Image - No Cropping */}
      <div className="relative w-full">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-auto block"
        />

        {/* Content Overlay at Top of Image */}
        <div className="absolute bottom-4 left-4 sm:left-8 right-4 sm:right-8 z-10">
          <div className="lg:col-span-7 space-y-4 text-left text-white">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/30 border border-orange-400/50 text-white text-xs font-bold tracking-wide shadow-sm backdrop-blur-sm">
              <span>{subtitle}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <button
                onClick={() => {
                  if (buttonLink) {
                    if (buttonLink.startsWith("http")) {
                      window.open(buttonLink, "_blank", "noopener noreferrer");
                    } else {
                      window.location.href = buttonLink;
                    }
                  }
                }}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-bold px-7 py-3.5 text-sm uppercase tracking-wider shadow-lg shadow-orange-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <span>{buttonText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};