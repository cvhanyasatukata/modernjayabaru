import React from "react";

interface StructuredDataProps {
  type?: "Organization" | "LocalBusiness";
  name?: string;
  description?: string;
  url?: string;
  logo?: string;
  address?: {
    streetAddress?: string;
    addressLocality?: string;
    addressRegion?: string;
    postalCode?: string;
    addressCountry?: string;
  };
  telephone?: string;
  email?: string;
  openingHours?: string[];
  sameAs?: string[];
  priceRange?: string;
}

export const StructuredData: React.FC<StructuredDataProps> = ({
  type = "LocalBusiness",
  name = "CV Modern Jaya Baru",
  description = "Perusahaan kontraktor konstruksi yang berbasis di Kota Banda Aceh, Provinsi Aceh. Spesialisasi: Kontraktor konstruksi sipil, pengerjaan bangunan gedung, dan leveransier.",
  url = "https://cvmodernjayabaru.co.id",
  logo = "https://cvmodernjayabaru.co.id/logo-cv-modern-jaya-baru.png",
  address = {
    streetAddress: "Jl. Kampus UNIDA Nomor 16, Gampong Lamteumen Timur",
    addressLocality: "Kecamatan Jaya Baru",
    addressRegion: "Aceh",
    postalCode: "23320",
    addressCountry: "ID",
  },
  telephone = "+6281234567890",
  email = "cv.modernjaya@gmail.com",
  openingHours = ["Mo-Sa 08:30-17:30"],
  sameAs = [],
  priceRange = "$$",
}) => {
  const structuredData: any = {
    "@context": "https://schema.org",
    "@type": type,
    name,
    description,
    url,
    logo,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.streetAddress,
      addressLocality: address.addressLocality,
      addressRegion: address.addressRegion,
      postalCode: address.postalCode,
      addressCountry: address.addressCountry,
    },
    telephone,
    email,
    openingHours,
    priceRange,
  };

  if (sameAs.length > 0) {
    structuredData.sameAs = sameAs;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
};

export default StructuredData;