import { useEffect, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { supabase } from "@/integrations/supabase/client";

interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  tag: string;
}

const Pelayanan = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
          try {
            const { data, error } = await supabase.from("services").select("*").order("created_at", { ascending: true });
            console.log("[Pelayanan] services data:", data, "error:", error);
            if (data) setServices(data);
          } catch (error) {
            console.error("[Pelayanan] Error fetching services:", error);
          } finally {
            setLoading(false);
          }
        };

    fetchData();

    const channel = supabase
      .channel("services-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "services" },
        (payload) => {
          const newService = payload.new as Service;
          if (payload.eventType === "DELETE") {
            setServices((current) => current.filter((s) => s.id !== newService.id));
          } else if (payload.eventType === "INSERT") {
            setServices((current) => [...current, newService]);
          } else {
            setServices((current) =>
              current.map((s) => (s.id === newService.id ? newService : s))
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-primary mb-6">
              Pelayanan Kami
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Kami menawarkan berbagai layanan yang dirancang untuk membantu
              perusahaan Anda mencapai tujuan bisnis di era digital.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 gap-6 max-w-3xl mx-auto">
            {loading ? (
              <div className="col-span-full text-center text-gray-500 py-12">
                Memuat layanan...
              </div>
            ) : services.length === 0 ? (
              <div className="col-span-full text-center text-gray-500 py-12">
                Belum ada layanan tersedia.
              </div>
            ) : (
              services.map((service) => {
                const getFeatures = (title: string) => {
                                  switch (title) {
                                    case "Kontraktor Gedung":
                                      return [
                                        "Manajemen proyek profesional",
                                        "Standar kualitas tinggi",
                                        "Tepat waktu & sesuai spesifikasi",
                                        "Garansi hasil kerja",
                                      ];
                                    case "Rancang & Bangun":
                                      return [
                                        "Desain arsitektur & struktur",
                                        "Perizinan & legalitas",
                                        "Konstruksi hingga finishing",
                                        "One-stop solution",
                                      ];
                                    case "Pekerjaan Sipil":
                                      return [
                                        "Jalan & jembatan",
                                        "Drainase & irigasi",
                                        "Infrastruktur publik",
                                        "Standar SNI",
                                      ];
                                    case "Program Magang":
                                      return [
                                        "Pelatihan langsung di lapangan",
                                        "Bimbingan teknis profesional",
                                        "Sertifikat magang",
                                        "Peluang karir",
                                      ];
                                    default:
                                      return [];
                                  }
                                };
              
                              return (
                                <ServiceCard
                                  key={service.id}
                                  icon={
                                    <svg
                                      className="w-6 h-6 text-primary"
                                      viewBox="0 0 24 24"
                                      fill="currentColor"
                                      aria-hidden="true"
                                    >
                                      <path d="M12 2L15 5h-1.37l-3.05 3.33L9 18h5.86l-1.22-2.06L3.74 7H1c-1.1 0-2 .9-2 2v10c0 1.1.89 2 2 2h2v2h10v-2h2v-2h-5.86l-1.06 1.83L15 23H9l-3.34-3.66H5c-1.1 0-2-.9-2 2V10h-2V7c0-1.1.89-2 2-2h1.37l3.05-3.33L12 2z" />
                                    </svg>
                                  }
                                  title={service.title}
                                  description={service.description}
                                  features={getFeatures(service.title)}
                                  price={service.price}
                                  popular={service.tag === "Layanan Utama"}
                                  className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all duration-300 relative"
                                />
                              );
                            })
            )}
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