import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { supabase } from "@/integrations/supabase/client";
import {
  Calendar,
  Tag,
  ArrowRight,
  ChevronDown,
  Filter,
  Users,
  Newspaper,
  Image as ImageIcon,
} from "lucide-react";

interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  created_at: string;
}

const categories = [
  { name: "Semua", value: "", icon: Filter },
  { name: "CSR", value: "CSR", icon: Users },
  { name: "Kegiatan", value: "Kegiatan", icon: Newspaper },
  { name: "Galeri", value: "Galeri", icon: ImageIcon },
];

const News = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
    const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const categoryFromUrl = new URLSearchParams(location.search).get("category") || "";

  const filteredNews = selectedCategory
    ? news.filter((item) => item.category === selectedCategory)
    : news;

  useEffect(() => {
    // Selalu sinkronkan selectedCategory dengan query parameter URL
    setSelectedCategory(categoryFromUrl);

    const fetchNews = async () => {
      try {
        const { data, error } = await supabase
          .from("news")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setNews(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        console.error("Error fetching news:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();

    const channel = supabase
      .channel("news-realtime-public")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "news" },
        (payload) => {
          console.log("[News] Realtime event:", payload.eventType, payload.new);
          const newItem = payload.new as NewsItem;
          if (payload.eventType === "DELETE") {
            setNews((current) => current.filter((n) => n.id !== (payload.old as { id: string })?.id));
          } else if (payload.eventType === "INSERT") {
            setNews((current) => [newItem, ...current.filter((n) => n.id !== newItem.id)]);
          } else {
            setNews((current) =>
              current.map((n) => (n.id === newItem.id ? newItem : n))
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [categoryFromUrl]);

  const getCategoryIcon = (category: string) => {
    const cat = categories.find((c) => c.value === category);
    return cat ? cat.icon : Filter;
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-primary mb-6">
              Berita & Artikel
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Ikuti perkembangan terbaru dari CV Modern Jaya Baru, mulai dari
              pencapaian proyek hingga inovasi konstruksi kami.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter Dropdown */}
      <section className="py-6 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Filter Berita</h2>
            <div className="relative">
              <button
                onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                className="flex items-center gap-3 px-4 py-2 bg-white border border-gray-300 rounded-xl hover:border-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500"
                aria-label="Pilih kategori"
              >
                <Tag className="w-5 h-5 text-orange-500" />
                <span className="font-medium text-slate-700">
                  {selectedCategory || "Semua Kategori"}
                </span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
              {showCategoryDropdown && (
                <div className="absolute top-full right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 min-w-[200px]">
                  {categories.map((category) => (
                    <button
                      key={category.name}
                      onClick={() => {
                                              setSelectedCategory(category.value);
                                              setShowCategoryDropdown(false);
                                              // Update URL using React Router navigate
                                              navigate(`/news?category=${category.value}`, { replace: true });
                                            }}
                      className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-gray-50 first:rounded-t-xl last:rounded-b-xl transition-colors"
                    >
                      <category.icon className="w-4 h-4 text-orange-500" />
                      <span className="text-sm text-slate-700">{category.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Memuat berita...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12 text-red-500">
              <p>Gagal memuat berita: {error}</p>
            </div>
          ) : filteredNews.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                {selectedCategory
                  ? `Belum ada berita di kategori "${selectedCategory}".`
                  : "Belum ada berita yang tersedia. Silakan cek kembali nanti."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredNews.map((item) => (
                <Link
                  key={item.id}
                  to={`/news/${item.id}`}
                  className="hover:no-underline"
                >
                  <article className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col">
                    {/* Image Cover */}
                    {item.image_url ? (
                      <div className="w-full h-44 overflow-hidden bg-slate-100">
                        <img
                          src={item.image_url}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-44 bg-gradient-to-br from-orange-100 to-amber-50 flex items-center justify-center">
                        <ImageIcon className="w-12 h-12 text-orange-300" />
                      </div>
                    )}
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
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default News;