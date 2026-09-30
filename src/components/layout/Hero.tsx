import React from "react";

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
          </div>
        </div>
      </div>
    </section>
  );
};