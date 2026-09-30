import { Layout } from "@/components/layout/Layout";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { MapPin, Phone, Mail, Clock, Building2, Hash } from "lucide-react";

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
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-orange-50/50 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-700 text-sm font-semibold mb-6">
              <Building2 className="w-4 h-4" />
              CV Modern Jaya Baru
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-4">
              Hubungi Kami
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Informasi kontak dan alamat CV Modern Jaya Baru. Silakan hubungi kami untuk informasi lebih lanjut.
            </p>
          </div>
        </div>
      </section>

      {/* Kontak Section */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6">
          {loading ? (
            <div className="text-center py-16">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-orange-500 mx-auto mb-4"></div>
              <p className="text-slate-500">Memuat informasi kontak...</p>
            </div>
          ) : error ? (
            <div className="text-center py-16 text-red-500">
              <p>Gagal memuat informasi kontak: {error}</p>
            </div>
          ) : kontak.length === 0 ? (
            <div className="text-center py-16">
              <MapPin className="w-14 h-14 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 text-lg">Belum ada informasi kontak yang tersedia.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {kontak.map((item, index) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Alamat */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 flex-shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-1">alamat</h3>
                        <p className="text-slate-700 leading-relaxed">{item.alamat}</p>
                      </div>
                    </div>

                    {/* Kode Pos */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 flex-shrink-0">
                        <Hash className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-1">Kode Pos</h3>
                        <p className="text-slate-700">{item.kode_pos || "-"}</p>
                      </div>
                    </div>

                    {/* Telepon */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 flex-shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-1">Telepon</h3>
                        <p className="text-slate-700">{item.telefon}</p>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 flex-shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-1">Email</h3>
                        <p className="text-slate-700">{item.email}</p>
                      </div>
                    </div>

                    {/* Jam Kerja */}
                    <div className="flex items-start gap-4 md:col-span-2">
                      <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 flex-shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-1">Jam Kerja</h3>
                        <p className="text-slate-700">{item.jam_kerja}</p>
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