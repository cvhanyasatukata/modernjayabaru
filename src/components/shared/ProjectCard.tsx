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

export const ProjectCard = ({ title, category, description, year, icon, image, className }: ProjectCardProps) => {
  return (
    <div
      className={cn(
        "group rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-300",
        className
      )}
    >
      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-orange-50 to-amber-50">
        {image && image.startsWith('http') ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              // Fallback to icon if image fails to load
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                parent.innerHTML = `
                  <div class="w-24 h-24 rounded-2xl bg-white/80 border border-orange-200 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    ${icon}
                  </div>
                `;
              }
            }}
          />
        ) : (
          <div className="w-24 h-24 rounded-2xl bg-white/80 border border-orange-200 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-2 text-gray-900">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
};