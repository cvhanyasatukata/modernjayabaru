import { useState } from "react";

interface JobCardProps {
  title: string;
  department: string;
  location: string;
  type: string;
  description?: string;
}

export const JobCard = ({ title, department, location, type, description }: JobCardProps) => {
  const [showMessage, setShowMessage] = useState(false);

  const handleClick = () => {
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 3000);
  };

  return (
    <div className="p-6 rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-primary font-medium">{department}</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium whitespace-nowrap">
          {type}
        </span>
      </div>
      <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
        <span className="flex items-center gap-1">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
          </svg>
          {location}
        </span>
      </div>
      {description && (
        <p className="text-sm text-gray-500 mb-4">{description}</p>
      )}
      <button
        onClick={handleClick}
        className="inline-flex items-center gap-2 text-primary text-sm font-medium hover:underline mt-auto cursor-pointer"
      >
        Lowongan Belum Tersedia
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.21L7 14.14 2 9.27l6.91-1.02L12 2z" />
        </svg>
      </button>
      {showMessage && (
        <p className="text-xs text-gray-500 mt-2">Lowongan ini belum tersedia. Silakan cek kembali nanti.</p>
      )}
    </div>
  );
};