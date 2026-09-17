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
    <>
      {popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs px-4 py-1 rounded-full">
          Paling Populer
        </span>
      )}
      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-gray-900">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
      {price && (
        <div className="mt-2 text-sm font-medium text-orange-600">
          {price}
        </div>
      )}
    </>
  );
};