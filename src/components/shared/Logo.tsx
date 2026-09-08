import React from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "full" | "icon" | "stacked";
  theme?: "light" | "dark";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = "full",
  theme = "dark", // 'dark' = dark text for light background; 'light' = white/bright text for dark background
  size = "md",
  className,
  showTagline = true,
}) => {
  const imageSizes = {
    sm: "h-9 w-auto",
    md: "h-11 sm:h-13 w-auto",
    lg: "h-16 sm:h-18 w-auto",
    xl: "h-20 sm:h-24 w-auto",
  };

  const titleSizes = {
    sm: "text-sm sm:text-base font-black",
    md: "text-lg sm:text-xl md:text-2xl font-black",
    lg: "text-2xl sm:text-3xl font-black",
    xl: "text-3xl sm:text-4xl font-black",
  };

  const tagSizes = {
    sm: "text-[8px] sm:text-[9px] tracking-[0.16em]",
    md: "text-[9.5px] sm:text-[11px] tracking-[0.2em]",
    lg: "text-xs sm:text-sm tracking-[0.22em]",
    xl: "text-sm sm:text-base tracking-[0.24em]",
  };

  return (
    <div className={cn("inline-flex items-center gap-3 select-none group", className)}>
      {/* Official CV Modern Jaya Baru Logo Image */}
      <img
        src="/logo.png"
        alt="Logo CV Modern Jaya Baru"
        className={cn(
          "object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-sm flex-shrink-0",
          imageSizes[size]
        )}
      />

      {/* Text on the right side of the Logo */}
      {variant !== "icon" && (
        <div className="flex flex-col justify-center text-left">
          <div className="flex items-center flex-wrap gap-1.5 leading-none">
            <span
              className={cn(
                titleSizes[size],
                "uppercase tracking-tight leading-none",
                theme === "light" ? "text-white" : "text-[#0f172a]"
              )}
            >
              CV MODERN JAYA BARU
            </span>
          </div>

          {showTagline && (
            <span
              className={cn(
                tagSizes[size],
                "font-bold uppercase mt-1 leading-tight",
                theme === "light"
                  ? "text-orange-400"
                  : "text-orange-600"
              )}
            >
              CONTRACTOR & LEVERANSIER
            </span>
          )}
        </div>
      )}
    </div>
  );
};
