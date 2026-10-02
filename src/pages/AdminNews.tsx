import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Newspaper, ArrowLeft, Save, Filter, ChevronDown, Users, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

interface NewNewsForm {
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

const categories = [
  { name: "Semua", value: "", icon: Filter },
  { name: "CSR", value: "CSR", icon: Users },
  { name: "Kegiatan", value: "Kegiatan", icon: Newspaper },
  { name: "Galeri", value: "Galeri", icon: ImageIcon },
];

const AdminNews = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [newNews, setNewNews] = useState<NewNewsForm>({
    title: "",
    excerpt: "",
    date: "",
    category: "",
  });
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  const filteredNews = selectedCategory
    ? news.filter((item) => item.category === selectedCategory)
    : news;

  useEffect(() => {
    fetchNews();

    // Real-time subscription for admin panel
    const channel = supabase
      .channel("admin-news-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "news" },
        (payload) => {
          console.log("[AdminNews] Realtime event:", payload.eventType, payload.new);
          const newItem = payload.new as NewsItem;
          if (payload.eventType === "DELETE") {
            setNews((current) => current.filter((n) => n.id !== newItem.id));
          } else if (payload.eventType === "INSERT") {
            setNews((current) => [newItem, ...current]);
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
  }, []);

  const fetchNews = async () => {
    try {
      const { data, error } = await supabase.from("news").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      if (data) setNews(data);
    } catch (error) {
      console.error("Error fetching news:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      await supabase.from("news").upsert(news);
      toast({
        title: "Berhasil!",
        description: "Berita berhasil disimpan dan tersinkronisasi dengan panel publik.",
      });
    } catch (error) {
      console.error("Error saving news:", error);
      toast({
        title: "Error",
        description: "Gagal menyimpan berita.",
        variant: "destructive",
      });
    }
  };

  const handleAddNews = async () => {
    try {
      const { data, error } = await supabase
        .from("news")
        .insert(newNews)
        .select()
        .single();

      if (error) throw error;

      if (data) {
        setNews([data as NewsItem, ...news]);
        setNewNews({
          title: "",
          excerpt: "",
          date: "",
          category: "",
        });
        toast({
          title: "Berhasil!",
          description: "Berita baru berhasil ditambahkan dan tersinkronisasi dengan panel publik.",
        });
      }
    } catch (error) {
      console.error("Error adding news:", error);
      toast({
        title: "Error",
        description: "Gagal menambahkan berita.",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase.from("news").delete().eq("id", id);
      if (error) throw error;
      setNews(news.filter((n) => n.id !== id));
      toast({
        title: "Dihapus",
        description: "Berita berhasil dihapus dari panel publik.",
      });
    } catch (error) {
      console.error("Error deleting news:", error);
      toast({
        title: "Error",
        description: "Gagal menghapus berita.",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-slate-500">Memuat data...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-border p-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate("/admin/dashboard")}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <Newspaper className="w-6 h-6 text-orange-500" />
            <span className="text-xl font-black text-slate-900">Kelola Berita</span>
          </div>
          <div className="relative">
            <button
              onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
              className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-xl hover:border-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500"
              aria-label="Pilih kategori berita"
            >
              <Filter className="w-4 h-4 text-orange-500" />
              <span className="font-medium text-slate-700">
                {selectedCategory || "Semua Kategori"}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>
            {showCategoryDropdown && (
              <div className="absolute top-full right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 min-w-[200px] max-h-[400px] overflow-y-auto">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => {
                      setSelectedCategory(cat.value);
                      setShowCategoryDropdown(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm hover:bg-gray-50 transition-colors first:rounded-t-xl last:rounded-b-xl"
                  >
                    <cat.icon className="w-3 h-3 text-orange-500" />
                    <span className="text-slate-700">{cat.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <Button onClick={handleSave} className="bg-orange-500 hover:bg-orange-600">
            <Save className="w-4 h-4 mr-2" />
            Simpan
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 sm:p-8 lg:p-8 space-y-6">
        <Card className="bg-white rounded-2xl shadow-sm border border-border">
          <CardHeader>
            <CardTitle className="font-black text-slate-900">Daftar Berita</CardTitle>
            <CardDescription>Kelola berita & artikel CV Modern Jaya Baru</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredNews.map((item) => (
                <div key={item.id} className="p-4 rounded-lg bg-orange-50 border border-orange-100">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-xs text-orange-500">{item.category}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded">
                        {item.date}
                      </span>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-orange-500 hover:text-orange-600 text-sm"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 line-clamp-2">
                    {item.excerpt}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white rounded-2xl shadow-sm border border-border">
          <CardHeader>
            <CardTitle className="font-black text-slate-900">Tambah Berita</CardTitle>
            <CardDescription>Data akan langsung tersinkronisasi ke panel publik setelah disimpan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Judul Berita</Label>
                <Input
                  value={newNews.title}
                  onChange={(e) => setNewNews({ ...newNews, title: e.target.value })}
                  placeholder="Contoh: Corporateia Raih Penghargaan"
                />
              </div>
              <div className="space-y-2">
                <Label>Kategori</Label>
                <select
                  value={newNews.category}
                  onChange={(e) => setNewNews({ ...newNews, category: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                >
                  <option value="">Pilih Kategori</option>
                  <option value="CSR">CSR</option>
                  <option value="Kegiatan">Kegiatan</option>
                  <option value="Galeri">Galeri</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Ekstrak</Label>
              <Textarea
                value={newNews.excerpt}
                onChange={(e) => setNewNews({ ...newNews, excerpt: e.target.value })}
                placeholder="Ringkasan berita..."
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label>Tanggal</Label>
              <Input
                value={newNews.date}
                onChange={(e) => setNewNews({ ...newNews, date: e.target.value })}
                placeholder="Contoh: 15 Januari 2024"
              />
            </div>
            <Button onClick={handleAddNews} className="w-full bg-orange-500 hover:bg-orange-600">
              <Save className="w-4 h-4 mr-2" />
              Tambah Berita
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminNews;