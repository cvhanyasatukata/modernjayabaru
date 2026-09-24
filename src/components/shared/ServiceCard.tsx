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
    <div className={cn("relative", className)}>
      {popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs px-4 py-1 rounded-full">
          Paling Populer
        </span>
      )}
      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-gray-900">{title}</h3>
      <p className="text-gray-600 text-sm mb-3">{description}</p>
      {price && (
        <span className="inline-block bg-orange-100 text-orange-600 text-xs font-bold px-3 py-1 rounded-full mb-3">
          {price}
        </span>
      )}
      {features.length > 0 && (
        <ul className="space-y-1.5">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
              {feature}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};