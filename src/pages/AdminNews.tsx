import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Newspaper,
  ArrowLeft,
  Save,
  Filter,
  ChevronDown,
  Users,
  Image as ImageIcon,
  Upload,
  X,
  Trash2,
  Edit2,
  CheckCircle2,
  Loader2,
} from "lucide-react";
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
  image_url?: string | null;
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
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Editing state
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<{
    title: string;
    excerpt: string;
    date: string;
    category: string;
    image_url: string;
  }>({
    title: "",
    excerpt: "",
    date: new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    category: "Kegiatan",
    image_url: "",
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
  }, []);

  const fetchNews = async () => {
    try {
      const { data, error } = await supabase
        .from("news")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      if (data) setNews(data);
    } catch (error) {
      console.error("Error fetching news:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast({
        title: "Format Salah",
        description: "Harap pilih file gambar (JPG, PNG, WEBP, dll).",
        variant: "destructive",
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "Ukuran Terlalu Besar",
        description: "Maksimal ukuran foto adalah 5MB.",
        variant: "destructive",
      });
      return;
    }

    try {
      setUploadingImage(true);
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `news/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("news-images")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: true,
        });

      if (uploadError) {
        throw uploadError;
      }

      const { data: publicUrlData } = supabase.storage
        .from("news-images")
        .getPublicUrl(filePath);

      setFormData((prev) => ({
        ...prev,
        image_url: publicUrlData.publicUrl,
      }));

      toast({
        title: "Foto Berhasil Diunggah!",
        description: "Foto siap disimpan bersama konten berita.",
      });
    } catch (error: any) {
      console.error("Error uploading image:", error);
      toast({
        title: "Gagal Mengunggah Foto",
        description: error.message || "Terjadi kesalahan saat upload foto.",
        variant: "destructive",
      });
    } finally {
      setUploadingImage(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleRemoveImage = () => {
    setFormData((prev) => ({ ...prev, image_url: "" }));
  };

  const handleStartEdit = (item: NewsItem) => {
    setEditingId(item.id);
    setFormData({
      title: item.title,
      excerpt: item.excerpt,
      date: item.date,
      category: item.category || "Kegiatan",
      image_url: item.image_url || "",
    });
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({
      title: "",
      excerpt: "",
      date: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      category: "Kegiatan",
      image_url: "",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast({
        title: "Validasi Gagal",
        description: "Judul berita tidak boleh kosong.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.excerpt.trim()) {
      toast({
        title: "Validasi Gagal",
        description: "Isi/ringkasan berita tidak boleh kosong.",
        variant: "destructive",
      });
      return;
    }

    try {
      setSubmitting(true);

      if (editingId) {
        // Update existing news
        const { error } = await supabase
          .from("news")
          .update({
            title: formData.title,
            excerpt: formData.excerpt,
            date: formData.date,
            category: formData.category,
            image_url: formData.image_url || null,
            updated_at: new Date().toISOString(),
          })
          .eq("id", editingId);

        if (error) throw error;

        toast({
          title: "Berhasil Diperbarui!",
          description: "Data berita dan foto berhasil diperbarui secara langsung.",
        });
        handleCancelEdit();
        fetchNews();
      } else {
        // Insert new news
        const { error } = await supabase.from("news").insert({
          title: formData.title,
          excerpt: formData.excerpt,
          date: formData.date,
          category: formData.category,
          image_url: formData.image_url || null,
        });

        if (error) throw error;

        toast({
          title: "Berita Ditambahkan!",
          description: "Berita baru & foto telah tayang di panel publik.",
        });

        handleCancelEdit();
        fetchNews();
      }
    } catch (error: any) {
      console.error("Error saving news:", error);
      toast({
        title: "Gagal Menyimpan",
        description: error.message || "Terjadi kesalahan saat menyimpan berita.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus berita ini?")) return;

    try {
      const { error } = await supabase.from("news").delete().eq("id", id);
      if (error) throw error;

      setNews((prev) => prev.filter((n) => n.id !== id));
      if (editingId === id) {
        handleCancelEdit();
      }

      toast({
        title: "Berita Dihapus",
        description: "Berita berhasil dihapus dari panel publik.",
      });
    } catch (error: any) {
      console.error("Error deleting news:", error);
      toast({
        title: "Error",
        description: error.message || "Gagal menghapus berita.",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center gap-2 text-slate-500 font-medium">
          <Loader2 className="w-5 h-5 animate-spin text-orange-500" />
          Memuat data berita...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* Top Navbar */}
      <div className="bg-white border-b border-border sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/admin/dashboard")}
              className="rounded-xl hover:bg-slate-100"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-orange-100 rounded-xl text-orange-600">
                <Newspaper className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-lg font-black text-slate-900 leading-tight">Kelola Berita & Foto</h1>
                <p className="text-xs text-slate-500">Panel Admin CV Modern Jaya Baru</p>
              </div>
            </div>
          </div>

          {/* Filter Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
              className="flex items-center gap-2 px-3.5 py-2 bg-white border border-gray-300 rounded-xl hover:border-orange-500 transition-colors shadow-sm text-sm"
              aria-label="Pilih kategori berita"
            >
              <Filter className="w-4 h-4 text-orange-500" />
              <span className="font-semibold text-slate-700">
                {selectedCategory || "Semua Kategori"}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>
            {showCategoryDropdown && (
              <div className="absolute top-full right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-xl z-50 min-w-[200px] overflow-hidden py-1">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => {
                      setSelectedCategory(cat.value);
                      setShowCategoryDropdown(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors ${
                      selectedCategory === cat.value
                        ? "bg-orange-50 text-orange-600 font-semibold"
                        : "text-slate-700 hover:bg-gray-50"
                    }`}
                  >
                    <cat.icon className="w-4 h-4 text-orange-500" />
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        {/* Form Tambah / Edit Berita */}
        <Card className="bg-white rounded-3xl shadow-sm border border-border overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-orange-50/70 to-amber-50/50 border-b border-orange-100/60 p-6">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-black text-slate-900 text-xl flex items-center gap-2">
                  {editingId ? (
                    <>
                      <Edit2 className="w-5 h-5 text-orange-500" />
                      Edit Berita & Foto
                    </>
                  ) : (
                    <>
                      <Upload className="w-5 h-5 text-orange-500" />
                      Tambah Berita & Upload Foto
                    </>
                  )}
                </CardTitle>
                <CardDescription className="mt-1 text-slate-600">
                  {editingId
                    ? "Perbarui informasi teks dan ganti foto berita yang dipilih."
                    : "Buat berita baru lengkap dengan upload foto cover untuk panel publik."}
                </CardDescription>
              </div>
              {editingId && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCancelEdit}
                  className="rounded-xl border-slate-300 text-slate-600 hover:bg-slate-100"
                >
                  <X className="w-4 h-4 mr-1" /> Batal Edit
                </Button>
              )}
            </div>
          </CardHeader>

          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Image Upload Area */}
              <div className="space-y-2">
                <Label className="font-bold text-slate-800 flex items-center justify-between">
                  <span>Foto / Cover Berita</span>
                  <span className="text-xs text-slate-400 font-normal">Maks. 5MB (JPG, PNG, WebP)</span>
                </Label>

                {formData.image_url ? (
                  <div className="relative rounded-2xl overflow-hidden border-2 border-orange-200 bg-orange-50/30 group max-w-lg">
                    <img
                      src={formData.image_url}
                      alt="Preview Berita"
                      className="w-full h-56 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-white text-slate-800 px-3.5 py-2 rounded-xl text-xs font-bold hover:bg-orange-50 flex items-center gap-1.5 shadow"
                      >
                        <Upload className="w-3.5 h-3.5 text-orange-500" /> Ganti Foto
                      </button>
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="bg-red-500 text-white px-3.5 py-2 rounded-xl text-xs font-bold hover:bg-red-600 flex items-center gap-1.5 shadow"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Hapus Foto
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                      uploadingImage
                        ? "border-orange-400 bg-orange-50/50 cursor-not-allowed"
                        : "border-slate-300 hover:border-orange-500 hover:bg-orange-50/30 bg-slate-50/50"
                    }`}
                  >
                    {uploadingImage ? (
                      <div className="flex flex-col items-center justify-center py-4">
                        <Loader2 className="w-8 h-8 text-orange-500 animate-spin mb-2" />
                        <p className="text-sm font-semibold text-slate-700">Sedang mengunggah foto...</p>
                        <p className="text-xs text-slate-400 mt-1">Harap tunggu sebentar</p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center py-2">
                        <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-600 mb-3 shadow-sm">
                          <ImageIcon className="w-6 h-6" />
                        </div>
                        <p className="text-sm font-bold text-slate-800">
                          Klik untuk memilih dan mengunggah foto
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          Foto akan langsung muncul di halaman Berita & Detail Berita publik
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  disabled={uploadingImage}
                />

                {/* Direct Image URL input fallback */}
                <div className="mt-2 flex items-center gap-2">
                  <Input
                    type="url"
                    placeholder="Atau tempelkan link URL foto langsung di sini..."
                    value={formData.image_url}
                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                    className="text-xs rounded-xl h-9"
                  />
                  {formData.image_url && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={handleRemoveImage}
                      className="text-xs text-red-500 hover:text-red-700 h-9 px-2"
                    >
                      Reset
                    </Button>
                  )}
                </div>
              </div>

              {/* Title & Category */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 space-y-2">
                  <Label className="font-bold text-slate-800">Judul Berita *</Label>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Contoh: CV Modern Jaya Baru Serahkan Bantuan CSR"
                    className="rounded-xl"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label className="font-bold text-slate-800">Kategori Berita</Label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full h-10 px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium bg-white"
                  >
                    <option value="Kegiatan">Kegiatan</option>
                    <option value="CSR">CSR</option>
                    <option value="Galeri">Galeri</option>
                  </select>
                </div>
              </div>

              {/* Date */}
              <div className="space-y-2">
                <Label className="font-bold text-slate-800">Tanggal Publikasi</Label>
                <Input
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  placeholder="Contoh: 15 Januari 2025"
                  className="rounded-xl"
                />
              </div>

              {/* Excerpt / Content */}
              <div className="space-y-2">
                <Label className="font-bold text-slate-800">Isi / Ringkasan Berita *</Label>
                <Textarea
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="Tuliskan isi berita, detail kegiatan, atau laporan CSR secara lengkap..."
                  rows={5}
                  className="rounded-xl resize-y"
                  required
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                {editingId && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancelEdit}
                    className="rounded-xl"
                  >
                    Batal
                  </Button>
                )}
                <Button
                  type="submit"
                  disabled={submitting || uploadingImage}
                  className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl px-6 font-bold shadow-md shadow-orange-500/20"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Menyimpan...
                    </>
                  ) : editingId ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Perbarui Berita
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Publikasikan Berita
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Daftar Berita */}
        <Card className="bg-white rounded-3xl shadow-sm border border-border">
          <CardHeader className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-black text-slate-900 text-xl">Daftar Berita ({filteredNews.length})</CardTitle>
                <CardDescription>
                  Semua berita yang aktif di panel publik. Anda dapat mengedit teks, memperbarui foto, atau menghapusnya.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {filteredNews.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                <Newspaper className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="font-semibold">Belum ada data berita.</p>
                <p className="text-sm text-slate-400 mt-1">Gunakan form di atas untuk menambahkan berita & mengunggah foto.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filteredNews.map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col sm:flex-row items-start gap-4 ${
                      editingId === item.id
                        ? "bg-orange-50/80 border-orange-400 ring-2 ring-orange-200"
                        : "bg-white border-gray-200 hover:border-orange-300 hover:shadow-sm"
                    }`}
                  >
                    {/* Thumbnail Image */}
                    <div className="w-full sm:w-36 h-28 flex-shrink-0 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 relative group">
                      {item.image_url ? (
                        <img
                          src={item.image_url}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-slate-50 p-2 text-center">
                          <ImageIcon className="w-6 h-6 mb-1 text-slate-300" />
                          <span className="text-[10px]">Tanpa Foto</span>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold">
                          {item.category || "Umum"}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">
                          {item.date}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-base mb-1.5 line-clamp-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed mb-3">
                        {item.excerpt}
                      </p>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleStartEdit(item)}
                          className="h-8 rounded-lg text-xs font-semibold text-slate-700 hover:text-orange-600 hover:border-orange-300"
                        >
                          <Edit2 className="w-3.5 h-3.5 mr-1.5 text-orange-500" /> Edit & Ganti Foto
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(item.id)}
                          className="h-8 rounded-lg text-xs font-semibold text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-3.5 h-3.5 mr-1.5" /> Hapus
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminNews;
