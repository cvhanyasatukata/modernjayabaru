import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { supabase } from "@/integrations/supabase/client";
import { SEO } from "@/components/SEO";
import {
  ArrowLeft,
  Calendar,
  Tag,
  FileText,
  RefreshCw,
  Share2,
  MessageSquare,
  Facebook,
  Twitter,
  Linkedin,
  Copy,
  Check,
  ExternalLink,
  Newspaper,
  Users,
  Image as ImageIcon,
} from "lucide-react";

interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  created_at: string;
  updated_at: string;
  image_url?: string | null;
}

const getIconForCategory = (category: string) => {
  switch (category) {
    case "CSR":
      return <Users className="w-6 h-6 text-orange-500" />;
    case "Kegiatan":
      return <Newspaper className="w-6 h-6 text-orange-500" />;
    case "Galeri":
      return <ImageIcon className="w-6 h-6 text-orange-500" />;
    default:
      return <Newspaper className="w-6 h-6 text-orange-500" />;
  }
};

const formatDate = (dateString: string) => {
  try {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return dateString;
  }
};

const DEFAULT_IMAGE = "https://cvmodernjayabaru.co.id/logo-cv-modern-jaya-baru.png";

function getPlaceholderImageForCategory(category: string): string {
  // Using placehold.co for reliable placeholder images with text
  const safeCategory = category || "Berita";
  const encodedCategory = encodeURIComponent(safeCategory);
  return `https://placehold.co/800x600/orange/white?text=${encodedCategory}`;
}

function getSeoImageUrl(image: string | undefined, id: string, category: string): string {
  if (!image) {
    // Return placeholder based on category when no image is available
    return getPlaceholderImageForCategory(category);
  }
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  // For data URIs, use the image server endpoint so social crawlers can fetch it
  return `${window.location.origin}/news-image/${id}`;
}

const shareOptions = [
  {
    name: "WhatsApp",
    icon: MessageSquare,
    color: "bg-green-500 hover:bg-green-600",
    getUrl: (url: string, title: string) =>
      `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`,
  },
  {
    name: "Facebook",
    icon: Facebook,
    color: "bg-blue-600 hover:bg-blue-700",
    getUrl: (url: string) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    name: "Twitter/X",
    icon: Twitter,
    color: "bg-sky-500 hover:bg-sky-600",
    getUrl: (url: string, title: string) =>
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    color: "bg-blue-700 hover:bg-blue-800",
    getUrl: (url: string, title: string) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`,
  },
  {
    name: "Salin Link",
    icon: Copy,
    color: "bg-slate-600 hover:bg-slate-700",
    getUrl: null,
  },
];

const NewsDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [news, setNews] = useState<NewsItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareUrl] = useState(() => window.location.href);

  useEffect(() => {
    if (!id) return;

    const fetchNews = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("news")
          .select("*")
          .eq("id", id)
          .single();

        if (error) throw error;
        if (data) {
          console.log("[NewsDetail] Fetched news:", data.title);
          setNews(data as NewsItem);
        }
      } catch (err) {
        console.error("[NewsDetail] Error fetching news:", err);
        setError(err instanceof Error ? err.message : "Gagal memuat berita");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();

    // Real-time subscription for this specific news item
    const channel = supabase
      .channel(`news-detail-${id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "news",
          filter: `id=eq.${id}`,
        },
        (payload) => {
          console.log("[NewsDetail] Realtime event:", payload.eventType, payload.new);
          if (payload.eventType === "DELETE") {
            setNews(null);
            setError("Berita telah dihapus");
          } else if (payload.new) {
            setNews(payload.new as NewsItem);
            setError(null);
          }
        }
      )
      .subscribe((status) => {
        console.log("[NewsDetail] Realtime subscription status:", status);
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [id]);

  const handleImageError = () => {
    setImageError(true);
  };

  const handleShare = async (option: typeof shareOptions[0]) => {
    if (option.name === "Salin Link") {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        const textArea = document.createElement("textarea");
        textArea.value = shareUrl;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } else if (navigator.share && option.name !== "Salin Link") {
      try {
        await navigator.share({
          title: news?.title,
          text: news?.excerpt,
          url: shareUrl,
        });
      } catch {
        window.open(option.getUrl!(shareUrl, news?.title || ""), "_blank", "noopener,noreferrer");
      }
    } else {
      if (option.getUrl) {
        window.open(option.getUrl(shareUrl, news?.title || ""), "_blank", "noopener,noreferrer");
      }
    }
    setShareOpen(false);
  };

  const handleNativeShare = async () => {
    if (!news) return;
    try {
      if (navigator.share) {
        await navigator.share({
          title: news.title,
          text: news.excerpt,
          url: shareUrl,
        });
      } else {
        setShareOpen(true);
      }
    } catch {
      setShareOpen(true);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <RefreshCw className="w-8 h-8 animate-spin text-orange-500 mx-auto mb-4" />
            <p className="text-slate-600">Memuat detail berita...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (error || !news) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center px-6">
            <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Berita Tidak Ditemukan</h2>
            <p className="text-slate-500 mb-6">{error || "Berita tidak tersedia atau telah dihapus"}</p>
            <Link
              to="/news"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Daftar Berita
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* SEO - only render when news data is available */}
      {news && (
        <SEO
          title={news.title}
          description={news.excerpt}
          image={getSeoImageUrl(news.image_url, news.id, news.category)}
          url={shareUrl}
          type="article"
        />
      )}
      {/* Share Modal */}
      {shareOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setShareOpen(false)}
          role="dialog"
          aria-label="Bagikan berita"
        >
          <div
            className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">Bagikan Berita</h3>
              <button
                onClick={() => setShareOpen(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
                aria-label="Tutup"
              >
                <ExternalLink className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-slate-500 mb-4 truncate">{news.title}</p>
            <div className="grid grid-cols-3 gap-3">
              {shareOptions.map((option) => (
                <button
                  key={option.name}
                  onClick={() => handleShare(option)}
                  className={`flex flex-col items-center gap-2 px-4 py-3 rounded-xl text-white text-sm font-medium transition-all ${option.color}`}
                  disabled={copied && option.name === "Salin Link"}
                >
                  <option.icon className="w-5 h-5" />
                  <span className="text-xs">{option.name}</span>
                  {copied && option.name === "Salin Link" && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Floating Share Button */}
      <button
        onClick={handleNativeShare}
        className="fixed bottom-6 right-6 z-40 bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-full shadow-lg transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
        aria-label="Bagikan berita"
      >
        <Share2 className="w-6 h-6" />
      </button>

      {/* Breadcrumb & Back Button */}
      <section className="py-6 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4">
            <Link
              to="/news"
              className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Berita
            </Link>
            <span className="text-slate-400">/</span>
            <span className="font-medium text-slate-900 truncate max-w-md">{news.title}</span>
          </div>
        </div>
      </section>

      {/* News Hero Image Section (like ProjectDetail) */}
      <section className="relative">
        <div className="relative h-[400px] md:h-[500px] overflow-hidden">
          {news.image_url && !imageError ? (
            <img
              src={news.image_url}
              alt={news.title}
              className="w-full h-full object-cover"
              onError={handleImageError}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center">
              <div className="w-32 h-32 rounded-2xl bg-white/80 border border-orange-200 flex items-center justify-center shadow-lg">
                {getIconForCategory(news.category)}
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="max-w-7xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
                {getIconForCategory(news.category)}
                <span className="text-white font-semibold text-sm">{news.category}</span>
              </div>
              <div className="flex items-end justify-between gap-4 flex-wrap">
                <h1 className="text-4xl md:text-5xl font-black text-white mb-2">{news.title}</h1>
                <button
                  onClick={() => setShareOpen(true)}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm font-medium transition-all whitespace-nowrap"
                  aria-label="Bagikan berita"
                >
                  <Share2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Bagikan</span>
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-6 text-white/90 text-sm mt-2">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {news.date}
                </span>
                <span className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4" />
                  Diperbarui: {formatDate(news.updated_at)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Excerpt / Description */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Ringkasan</h2>
                <div className="prose prose-slate max-w-none">
                  <p className="text-slate-600 leading-relaxed whitespace-pre-line text-lg">{news.excerpt}</p>
                </div>
              </div>

              {/* Additional Info */}
              <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-gray-200">
                <div className="space-y-4">
                  <h3 className="font-semibold text-slate-900">Informasi Berita</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Tag className="w-5 h-5 text-orange-500 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-slate-500">Kategori</p>
                        <p className="font-medium text-slate-900">{news.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Calendar className="w-5 h-5 text-orange-500 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-slate-500">Tanggal Publikasi</p>
                        <p className="font-medium text-slate-900">{news.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <RefreshCw className="w-5 h-5 text-orange-500 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-slate-500">Terakhir Diperbarui</p>
                        <p className="font-medium text-slate-900">{formatDate(news.updated_at)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar - Image Card with Share */}
            <div className="space-y-6">
              <div className="sticky top-24">
                <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                  <div className="aspect-video relative overflow-hidden">
                    {news.image_url && !imageError ? (
                      <img
                        src={news.image_url}
                        alt={news.title}
                        className="w-full h-full object-cover"
                        onError={handleImageError}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center">
                        <div className="w-24 h-24 rounded-2xl bg-white/80 border border-orange-200 flex items-center justify-center shadow-lg">
                          {getIconForCategory(news.category)}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-slate-900">Foto Berita</h3>
                      <button
                        onClick={() => setShareOpen(true)}
                        className="flex items-center gap-1 text-orange-500 hover:text-orange-600 text-sm font-medium transition-colors"
                        aria-label="Bagikan berita"
                      >
                        <Share2 className="w-4 h-4" />
                        <span className="hidden sm:inline">Bagikan</span>
                      </button>
                    </div>
                    <p className="text-sm text-slate-500">
                      {news.image_url
                        ? !imageError
                          ? "Foto berita berhasil dimuat"
                          : "Foto tidak dapat ditampilkan (format tidak didukung)"
                        : "Belum ada foto untuk berita ini"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Ingin Tahu Lebih Lanjut?</h2>
          <p className="text-orange-100 text-lg mb-8 max-w-2xl mx-auto">
            Hubungi tim CV Modern Jaya Baru untuk informasi lebih lanjut tentang kegiatan dan program CSR kami.
          </p>
          <Link
            to="/kontak"
            className="inline-flex items-center gap-2 bg-white text-orange-600 hover:bg-orange-50 font-bold px-8 py-4 rounded-xl text-lg transition-all shadow-lg"
          >
            Hubungi Kami
            <ArrowLeft className="w-5 h-5 rotate-180" />
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default NewsDetail;