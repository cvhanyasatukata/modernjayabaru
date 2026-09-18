import { Layout } from "@/components/layout/Layout";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { Calendar, Tag, ArrowRight, FileText } from "lucide-react";

interface PajakItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  created_at: string;
}

const Pajak = () => {
  const [pajak, setPajak] = useState<PajakItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPajak = async () => {
      try {
        const { data, error } = await supabase
          .from("pajak")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setPajak(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        console.error("Error fetching pajak:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPajak();

    const channel = supabase
      .channel("pajak-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "pajak" },
        (payload) => {
          const newItem = payload.new as PajakItem;
          if (payload.eventType === "DELETE") {
            setPajak((current) => current.filter((p) => p.id !== newItem.id));
          } else if (payload.eventType === "INSERT") {
            setPajak((current) => [newItem, ...current]);
          } else {
            setPajak((current) =>
              current.map((p) => (p.id === newItem.id ? newItem : p))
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
              Informasi Pajak
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Ikuti informasi terbaru terkait pajak dan regulasi yang relevan
              dengan CV Modern Jaya Baru.
            </p>
          </div>
        </div>
      </section>

      {/* Pajak Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Memuat informasi pajak...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12 text-red-500">
              <p>Gagal memuat informasi pajak: {error}</p>
            </div>
          ) : pajak.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">Belum ada informasi pajak yang tersedia. Silakan cek kembali nanti.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pajak.map((item) => (
                <article
                  key={item.id}
                  className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col"
                >
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                        {item.category}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {item.date}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
                      {item.excerpt}
                    </p>
                    <button className="inline-flex items-center gap-1 text-primary text-sm font-medium hover:underline">
                      Baca selengkapnya
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Pajak;
