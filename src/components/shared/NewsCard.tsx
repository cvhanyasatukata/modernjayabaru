import { cn } from "@/lib/utils";

interface NewsCardProps {
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  className?: string;
}

export const NewsCard = ({ title, excerpt, image, date, category, className }: NewsCardProps) => {
  return (
    <div
      className={cn(
        "group rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-300",
        className
      )}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full bg-primary text-white text-xs font-medium">
            {category}
          </span>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 2a6 6 0 0 0-6 6c0 1.66.67 3.18 1.75 4.25L1 14.25l2.5 2.5 2-2 1.5 1.5L16 22l2-2-4.5-4.5 1.5-1.5-2-2-2.5 2.5A6 6 0 0 0 8 2z" />
          </svg>
          {date}
        </div>
        <h3 className="text-lg font-semibold mb-2 text-gray-900 group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-gray-600 text-sm mb-4">{excerpt}</p>
        <a href="#" className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
          Baca Selanjutnya
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.21L7 14.14 2 9.27l6.91-1.02L12 2z" />
          </svg>
        </a>
      </div>
    </div>
  );
};