import { Layout } from "@/components/layout/Layout";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

interface KontakItem {
  id: string;
  alamat: string;
  telefon: string;
  email: string;
  kode_pos: string;
  jam_kerja: string;
  updated_at: string;
}

const Kontak = () => {
  const [kontak, setKontak] = useState<KontakItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchKontak = async () => {
      try {
        const { data, error } = await supabase
          .from("kontak")
          .select("*")
          .order("updated_at", { ascending: false });

        if (error) throw error;
        setKontak(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        console.error("Error fetching kontak:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchKontak();

    const channel = supabase
      .channel("kontak-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "kontak" },
        (payload) => {
          const newItem = payload.new as KontakItem;
          if (payload.eventType === "DELETE") {
            setKontak((current) => current.filter((k) => k.id !== newItem.id));
          } else if (payload.eventType === "INSERT") {
            setKontak((current) => [newItem, ...current]);
          } else {
            setKontak((current) =>
              current.map((k) => (k.id === newItem.id ? newItem : k))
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
              Hubungi Kami
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Informasi kontak dan alamat CV Modern Jaya Baru. Silakan hubungi kami untuk informasi lebih lanjut.
            </p>
          </div>
        </div>
      </section>

      {/* Kontak Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Memuat informasi kontak...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12 text-red-500">
              <p>Gagal memuat informasi kontak: {error}</p>
            </div>
          ) : kontak.length === 0 ? (
            <div className="text-center py-12">
              <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">Belum ada informasi kontak yang tersedia. Silakan cek kembali nanti.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {kontak.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300"
                >
                  <div className="space-y-6">
                    {/* Alamat */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 flex-shrink-0">
                        <MapPin className="w-6 h-6 stroke-[2]" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-gray-900 tracking-wider uppercase mb-1">Alamat</h3>
                        <p className="text-gray-600">{item.alamat}</p>
                      </div>
                    </div>

                    {/* Telepon */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 flex-shrink-0">
                        <Phone className="w-6 h-6 stroke-[2]" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-gray-900 tracking-wider uppercase mb-1">Telepon</h3>
                        <p className="text-gray-600">{item.telefon}</p>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 flex-shrink-0">
                        <Mail className="w-6 h-6 stroke-[2]" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-gray-900 tracking-wider uppercase mb-1">Email</h3>
                        <p className="text-gray-600">{item.email}</p>
                      </div>
                    </div>

                    {/* Jam Kerja */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 flex-shrink-0">
                        <Clock className="w-6 h-6 stroke-[2]" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-gray-900 tracking-wider uppercase mb-1">Jam Kerja</h3>
                        <p className="text-gray-600">{item.jam_kerja}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Kontak;