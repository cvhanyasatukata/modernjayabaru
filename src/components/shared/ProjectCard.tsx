import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  image: string;
  year: string;
  icon: ReactNode;
  className?: string;
}

export const ProjectCard = ({ title, category, description, year, icon, className }: ProjectCardProps) => {
  return (
    <div
      className={cn(
        "group rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-300",
        className
      )}
    >
      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center">
        <div className="w-24 h-24 rounded-2xl bg-white/80 border border-orange-200 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-primary font-medium uppercase tracking-wide">{category}</span>
          <span className="text-xs text-gray-500">{year}</span>
        </div>
        <h3 className="text-lg font-semibold mb-2 text-gray-900">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>
        <a href="#" className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
          Lihat detail
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.21L7 14.14 2 9.27l6.91-1.02L12 2z" />
          </svg>
        </a>
      </div>
    </div>
  );
};