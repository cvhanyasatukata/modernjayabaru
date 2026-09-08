import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  features: string[];
  price: string;
  popular?: boolean;
  className?: string;
}

export const ServiceCard = ({ icon, title, description, features, price, popular, className }: ServiceCardProps) => {
  return (
    <div
      className={cn(
        "relative p-6 rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-300 flex flex-col",
        popular && "border-primary shadow-lg scale-105",
        className
      )}
    >
      {popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs px-4 py-1 rounded-full">
          Paling Populer
        </span>
      )}
      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-gray-900">{title}</h3>
      <p className="text-gray-600 text-sm mb-4 flex-grow">{description}</p>
      <ul className="space-y-2 mb-6">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
            <svg className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-auto">
        <div className="text-2xl font-bold text-primary mb-4">{price}</div>
        <a
          href="#"
          className={cn(
            "w-full inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors",
            popular
              ? "bg-primary text-white hover:bg-primary/90"
              : "border border-gray-300 text-gray-700 hover:bg-gray-50"
          )}
        >
          Pilih Paket
        </a>
      </div>
    </div>
  );
};