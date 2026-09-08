import React from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "full" | "icon" | "horizontal" | "badge";
  theme?: "light" | "dark";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = "full",
  theme = "dark", // 'dark' text for light bg, 'light' text for dark bg
  size = "md",
  className,
  showTagline = true,
}) => {
  const imageSizes = {
    sm: "h-9 w-auto",
    md: "h-12 sm:h-14 w-auto",
    lg: "h-16 sm:h-20 w-auto",
    xl: "h-24 sm:h-28 w-auto",
  };

  return (
    <div className={cn("inline-flex items-center gap-3 select-none group", className)}>
      {/* Official CV Modern Jaya Baru Logo Image */}
      <img
        src="/logo.png"
        alt="CV Modern Jaya Baru"
        className={cn(
          "object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-sm",
          imageSizes[size]
        )}
      />

      {variant === "horizontal" && (
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-1.5">
            <span className={cn("font-black tracking-tight uppercase leading-none text-xs", theme === "light" ? "text-white" : "text-slate-900")}>
              CV
            </span>
            <span className="font-black tracking-tight text-base sm:text-lg uppercase leading-none bg-gradient-to-r from-orange-500 via-amber-500 to-red-500 bg-clip-text text-transparent">
              Modern Jaya Baru
            </span>
          </div>
          {showTagline && (
            <span className={cn("text-[9.5px] sm:text-[10px] font-bold tracking-[0.18em] uppercase mt-0.5", theme === "light" ? "text-orange-400" : "text-orange-600")}>
              General Contractor & Renovation
            </span>
          )}
        </div>
      )}
    </div>
  );
};
