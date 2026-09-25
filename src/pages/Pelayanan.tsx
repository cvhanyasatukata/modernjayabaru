import { ReactNode } from "react";
import { Building2, GraduationCap, HardHat, PenLine } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ServiceCard } from "@/components/shared/ServiceCard";

interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  tag: string;
  icon: ReactNode;
  features: string[];
}

const services: Service[] = [
  {
    id: "kontraktor-gedung",
    title: "Kontraktor Gedung",
    description:
      "Melayani pembangunan, renovasi, dan pengelolaan proyek gedung dengan standar profesional.",
    price: "Hubungi Kami",
    tag: "Layanan Utama",
    icon: <Building2 className="w-6 h-6" />,
    features: [
      "Manajemen proyek profesional",
      "Standar kualitas tinggi",
      "Tepat waktu & sesuai spesifikasi",
      "Garansi hasil kerja",
    ],
  },
  {
    id: "rancang-bangun",
    title: "Rancang & Bangun",
    description:
      "Menyediakan layanan perancangan hingga pembangunan yang terintegrasi untuk kebutuhan proyek Anda.",
    price: "Custom Quote",
    tag: "Layanan",
    icon: <PenLine className="w-6 h-6" />,
    features: [
      "Desain arsitektur & struktur",
      "Perizinan & legalitas",
      "Konstruksi hingga finishing",
      "One-stop solution",
    ],
  },
  {
    id: "pekerjaan-sipil",
    title: "Pekerjaan Sipil",
    description:
      "Menangani berbagai pekerjaan infrastruktur sipil seperti jalan, jembatan, drainase, dan pekerjaan lapangan lainnya.",
    price: "Custom Quote",
    tag: "Layanan",
    icon: <HardHat className="w-6 h-6" />,
    features: [
      "Jalan & jembatan",
      "Drainase & irigasi",
      "Infrastruktur publik",
      "Standar SNI",
    ],
  },
  {
    id: "program-magang",
    title: "Program Magang",
    description:
      "Program pelatihan kerja untuk mengembangkan kompetensi mahasiswa dan profesional pemula di bidang konstruksi.",
    price: "Terbuka",
    tag: "Layanan",
    icon: <GraduationCap className="w-6 h-6" />,
    features: [
      "Pelatihan langsung di lapangan",
      "Bimbingan teknis profesional",
      "Sertifikat magang",
      "Peluang karir",
    ],
  },
];

const Pelayanan = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 bg-primary/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-primary mb-6">
              Pelayanan Kami
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Kami menawarkan berbagai layanan konstruksi yang dirancang untuk
              membantu perusahaan Anda mencapai tujuan proyek secara optimal.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4 max-w-7xl mx-auto">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                icon={service.icon}
                title={service.title}
                description={service.description}
                features={service.features}
                price={service.price}
                popular={service.tag === "Layanan Utama"}
                className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all duration-300 relative"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-primary mb-4">
              Proses Kerja Kami
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kami mengikuti proses yang terstruktur untuk memastikan hasil
              yang optimal dan kepuasan klien.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Diskusi</h3>
              <p className="text-sm text-gray-600">
                Kami mendiskusikan kebutuhan dan tujuan proyek Anda.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Perencanaan</h3>
              <p className="text-sm text-gray-600">
                Kami merancang rencana dan timeline proyek secara detail.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Eksekusi</h3>
              <p className="text-sm text-gray-600">
                Tim kami mengerjakan proyek dengan standar kualitas tinggi.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4">
                <span className="text-2xl font-bold">4</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Review</h3>
              <p className="text-sm text-gray-600">
                Kami melakukan review dan peluncuran proyek Anda.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Pelayanan;
