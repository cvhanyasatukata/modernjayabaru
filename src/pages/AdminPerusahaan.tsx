import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Building2,
  ArrowLeft,
  Save,
  Users,
  Plus,
  Trash2,
  Loader2,
  Target,
  Award,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  MessageSquareText,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface CompanyProfile {
  id: string;
  company_name: string;
  founded_date: string;
  akta_no: string;
  akta_update: string;
  description: string;
  visi: string;
  misi: string;
}

interface Executive {
  id: string;
  role: string;
  name: string;
  sort_order: number;
}

interface PhilosophyItem {
  id?: string;
  philosophy_key: string;
  philosophy_value: string;
}

interface GoogleReview {
  id: string;
  name: string;
  location: string;
  rating: number;
  review_text: string;
  image_url: string | null;
  created_at: string;
}

const AdminPerusahaan = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  // Company profile state
  const [companyName, setCompanyName] = useState("");
  const [foundedDate, setFoundedDate] = useState("");
  const [aktaNo, setAktaNo] = useState("");
  const [aktaUpdate, setAktaUpdate] = useState("");
  const [description, setDescription] = useState("");
  const [visi, setVisi] = useState("");
  const [misi, setMisi] = useState("");

  // Philosophy / Nilai Perusahaan state
  const [philosophies, setPhilosophies] = useState<PhilosophyItem[]>([]);

  // Executives state
  const [executives, setExecutives] = useState<Executive[]>([]);

  // Google Reviews state
  const [reviews, setReviews] = useState<GoogleReview[]>([]);
  const [reviewForm, setReviewForm] = useState({ name: "", location: "", rating: 5, review_text: "" });
  const [reviewLoading, setReviewLoading] = useState(true);
  const [reviewSaving, setReviewSaving] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  // Handle hash scrolling
  useEffect(() => {
    if (!loading && location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [loading, location.hash]);

  const fetchData = async () => {
    try {
      setLoading(true);

      // 1. Fetch company profile
      const { data: profileData, error: profileError } = await supabase
        .from("company_profile")
        .select("*")
        .single();

      if (profileData) {
        setCompanyName(profileData.company_name || "");
        setFoundedDate(profileData.founded_date || "");
        setAktaNo(profileData.akta_no || "");
        setAktaUpdate(profileData.akta_update || "");
        setDescription(profileData.description || "");
        setVisi(profileData.visi || "");
        setMisi(profileData.misi || "");
      }

      // 2. Fetch philosophies / nilai perusahaan
      const { data: philData, error: philError } = await supabase
        .from("company_philosophy")
        .select("*")
        .order("created_at", { ascending: true });

      if (philData && philData.length > 0) {
        setPhilosophies(philData);
      } else {
        // Default initial items if empty
        setPhilosophies([
          {
            philosophy_key: "Moden",
            philosophy_value: "Mengadaptasi konsep modernitas (modernity), keterbaruan metode, dan efisiensi teknologi kerja.",
          },
          {
            philosophy_key: "Jaya",
            philosophy_value: "Melambangkan kejayaan, keberhasilan, keberlanjutan usaha, dan kemakmuran bersama bagi seluruh mitra maupun pekerja.",
          },
          {
            philosophy_key: "Baru",
            philosophy_value: "Menyimbolkan semangat regenerasi, keterbukaan terhadap inovasi, kesegaran ide, dan kesiapan bertransformasi mengikuti tuntutan zaman.",
          },
          {
            philosophy_key: "Integritas & Kejujuran",
            philosophy_value: "Menjaga transparansi anggaran (RAB), kejelasan spesifikasi material, dan akuntabilitas dalam setiap tahapan kerja.",
          },
          {
            philosophy_key: "Kualitas & Presisi",
            philosophy_value: "Mengutamakan mutu pengerjaan konstruksi dan finishing terbaik yang kokoh, estetis, dan tahan lama.",
          },
          {
            philosophy_key: "Ketepatan Waktu",
            philosophy_value: "Disiplin jadwal pengadaan material dan pelaksanaan proyek sesuai timeline kontrak yang disepakati.",
          },
        ]);
      }

      // 3. Fetch executives
      const { data: execData, error: execError } = await supabase
        .from("company_executives")
        .select("*")
        .order("sort_order", { ascending: true });

      if (execData) {
        setExecutives(execData);
      }

      // 4. Fetch Google Reviews
      const { data: reviewData, error: reviewError } = await supabase
        .from("google_reviews")
        .select("*")
        .order("created_at", { ascending: false });

      if (reviewError) throw reviewError;
      setReviews(reviewData || []);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast({
        title: "Gagal",
        description: "Gagal memuat data perusahaan.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
      setReviewLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      // 1. Save company profile
      const { error: profileError } = await supabase
        .from("company_profile")
        .upsert({
          company_name: companyName,
          founded_date: foundedDate,
          akta_no: aktaNo,
          akta_update: aktaUpdate,
          description: description,
          visi: visi,
          misi: misi,
          updated_at: new Date().toISOString(),
        });

      if (profileError) throw profileError;

      // 2. Save philosophy / Nilai Perusahaan
      // Clear and re-insert or upsert philosophies
      await supabase.from("company_philosophy").delete().neq("id", "00000000-0000-0000-0000-000000000000");

      if (philosophies.length > 0) {
        const { error: philError } = await supabase.from("company_philosophy").insert(
          philosophies
            .filter((p) => p.philosophy_key.trim() !== "")
            .map((p) => ({
              philosophy_key: p.philosophy_key.trim(),
              philosophy_value: p.philosophy_value.trim(),
            }))
        );
        if (philError) throw philError;
      }

      // 3. Save executives
      await supabase.from("company_executives").delete().neq("id", "00000000-0000-0000-0000-000000000000");

      if (executives.length > 0) {
        const { error: execError } = await supabase.from("company_executives").insert(
          executives.map((exec, idx) => ({
            id: exec.id || `exec-${idx}`,
            role: exec.role,
            name: exec.name,
            sort_order: idx + 1,
          }))
        );

        if (execError) throw execError;
      }

      toast({
        title: "Berhasil!",
        description: "Data perusahaan (Profil, Visi & Misi, Nilai Perusahaan, dan Struktur) berhasil disimpan dan tersinkronisasi!",
      });
    } catch (error) {
      console.error("Error saving data:", error);
      toast({
        title: "Gagal",
        description: "Gagal menyimpan data perusahaan.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  // Philosophy handlers
  const updatePhilosophy = (index: number, field: keyof PhilosophyItem, value: string) => {
    const updated = [...philosophies];
    updated[index] = { ...updated[index], [field]: value };
    setPhilosophies(updated);
  };

  const addPhilosophy = () => {
    setPhilosophies([
      ...philosophies,
      { philosophy_key: "", philosophy_value: "" },
    ]);
  };

  const removePhilosophy = (index: number) => {
    if (philosophies.length <= 1) return;
    const updated = philosophies.filter((_, i) => i !== index);
    setPhilosophies(updated);
  };

  // Executive handlers
  const updateExecutive = (index: number, field: keyof Executive, value: string) => {
    const updated = [...executives];
    updated[index] = { ...updated[index], [field]: value };
    setExecutives(updated);
  };

  const addExecutive = () => {
    setExecutives([
      ...executives,
      { id: "", role: "", name: "", sort_order: executives.length + 1 },
    ]);
  };

  const removeExecutive = (index: number) => {
    if (executives.length <= 1) return;
    const updated = executives.filter((_, i) => i !== index);
    setExecutives(updated);
  };

  // Google Reviews handlers
  const handleAddReview = async () => {
    if (!reviewForm.name || !reviewForm.location || !reviewForm.review_text) {
      toast({
        title: "Validasi Gagal",
        description: "Semua field wajib diisi.",
        variant: "destructive",
      });
      return;
    }

    try {
      setReviewSaving(true);
      const { error } = await supabase.from("google_reviews").insert({
        name: reviewForm.name,
        location: reviewForm.location,
        rating: reviewForm.rating,
        review_text: reviewForm.review_text,
        user_id: null,
        image_url: null,
      });

      if (error) throw error;

      toast({
        title: "Berhasil",
        description: "Review berhasil ditambahkan.",
      });

      setReviewForm({ name: "", location: "", rating: 5, review_text: "" });
      const { data } = await supabase
        .from("google_reviews")
        .select("*")
        .order("created_at", { ascending: false });
      setReviews(data || []);
    } catch (error) {
      console.error("Error adding review:", error);
      toast({
        title: "Gagal",
        description: "Gagal menambahkan review.",
        variant: "destructive",
      });
    } finally {
      setReviewSaving(false);
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (!confirm("Yakin ingin menghapus review ini?")) return;

    try {
      const { error } = await supabase.from("google_reviews").delete().eq("id", id);
      if (error) throw error;

      toast({
        title: "Berhasil",
        description: "Review berhasil dihapus.",
      });
      const { data } = await supabase
        .from("google_reviews")
        .select("*")
        .order("created_at", { ascending: false });
      setReviews(data || []);
    } catch (error) {
      console.error("Error deleting review:", error);
      toast({
        title: "Gagal",
        description: "Gagal menghapus review.",
        variant: "destructive",
      });
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-3.5 h-3.5 ${star <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
          />
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-slate-600">Memuat data perusahaan dari database...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white border-b border-border p-4 sm:px-6 lg:px-8 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate("/admin/dashboard")}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <Building2 className="w-6 h-6 text-orange-500" />
            <div>
              <h1 className="text-xl font-black text-slate-900">Kelola Perusahaan</h1>
              <p className="text-xs text-slate-500">Profil, Visi Misi, Nilai Perusahaan & Struktur Organisasi</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button onClick={handleSave} disabled={saving} className="bg-orange-500 hover:bg-orange-600 font-bold">
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Menyimpan...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Simpan Semua Perubahan
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto p-6 sm:p-8 space-y-8">
        {/* Quick Anchor Navigation */}
        <div className="flex flex-wrap gap-2 p-3 bg-white rounded-xl border border-slate-200 shadow-sm">
          <a
            href="#profil"
            className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition flex items-center gap-1.5"
          >
            <Building2 className="w-3.5 h-3.5 text-orange-500" />
            1. Profil Perusahaan
          </a>
          <a
            href="#visi-misi"
            className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition flex items-center gap-1.5"
          >
            <Target className="w-3.5 h-3.5 text-orange-500" />
            2. Visi & Misi
          </a>
          <a
            href="#nilai-perusahaan"
            className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition flex items-center gap-1.5"
          >
            <Award className="w-3.5 h-3.5 text-orange-500" />
            3. Nilai Perusahaan & Google Reviews
          </a>
          <a
            href="#struktur"
            className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition flex items-center gap-1.5"
          >
            <Users className="w-3.5 h-3.5 text-orange-500" />
            4. Struktur Organisasi
          </a>
        </div>

        {/* 1. Company Profile Card */}
        <Card id="profil" className="bg-white rounded-2xl shadow-sm border border-border scroll-mt-24">
          <CardHeader className="border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-orange-100 text-orange-600">
                <Building2 className="w-5 h-5" />
              </span>
              <div>
                <CardTitle className="font-black text-slate-900 text-lg">1. Profil Perusahaan</CardTitle>
                <CardDescription>Informasi umum dan deskripsi legalitas CV Modern Jaya Baru di panel publik</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="font-semibold text-slate-700">Nama Perusahaan</Label>
                <Input value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label className="font-semibold text-slate-700">Tanggal & Keterangan Pendirian</Label>
                <Input value={foundedDate} onChange={(e) => setFoundedDate(e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="font-semibold text-slate-700">Nomor Akta Pendirian</Label>
                <Input value={aktaNo} onChange={(e) => setAktaNo(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label className="font-semibold text-slate-700">Nomor Akta Perubahan</Label>
                <Input value={aktaUpdate} onChange={(e) => setAktaUpdate(e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="font-semibold text-slate-700">Deskripsi Singkat Profil</Label>
              <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} />
            </div>
          </CardContent>
        </Card>

        {/* 2. Visi & Misi Card */}
        <Card id="visi-misi" className="bg-white rounded-2xl shadow-sm border border-border scroll-mt-24">
          <CardHeader className="border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-orange-100 text-orange-600">
                <Target className="w-5 h-5" />
              </span>
              <div>
                <CardTitle className="font-black text-slate-900 text-lg">2. Visi & Misi Perusahaan</CardTitle>
                <CardDescription>Arah strategis dan komitmen kerja yang ditampilkan di halaman publik</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <div className="space-y-2">
              <Label className="font-semibold text-slate-700">Visi Perusahaan</Label>
              <Textarea value={visi} onChange={(e) => setVisi(e.target.value)} rows={3} placeholder="Tuliskan visi perusahaan..." />
            </div>
            <div className="space-y-2">
              <Label className="font-semibold text-slate-700">Misi Perusahaan</Label>
              <Textarea value={misi} onChange={(e) => setMisi(e.target.value)} rows={4} placeholder="Tuliskan misi perusahaan..." />
            </div>
          </CardContent>
        </Card>

        {/* 3. Nilai & Filosofi Perusahaan Card */}
        <Card id="nilai-perusahaan" className="bg-white rounded-2xl shadow-sm border border-border scroll-mt-24">
          <CardHeader className="border-b border-slate-100 pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-lg bg-orange-100 text-orange-600">
                  <Award className="w-5 h-5" />
                </span>
                <div>
                  <CardTitle className="font-black text-slate-900 text-lg">3. Nilai Perusahaan & Filosofi</CardTitle>
                  <CardDescription>
                    Kelola makna filosofis (Moden, Jaya, Baru) serta Nilai-Nilai Inti (Core Values) yang langsung tersinkronisasi di panel publik
                  </CardDescription>
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addPhilosophy}
                className="border-orange-300 text-orange-600 hover:bg-orange-50 font-semibold"
              >
                <Plus className="w-4 h-4 mr-1.5" />
                Tambah Nilai / Filosofi
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-3">
              {philosophies.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-orange-50/60 border border-orange-200/80 transition hover:border-orange-400 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 flex-1">
                      <span className="w-7 h-7 rounded-lg bg-orange-500 text-white font-black text-xs flex items-center justify-center flex-shrink-0">
                        {idx + 1}
                      </span>
                      <Input
                        value={item.philosophy_key}
                        onChange={(e) => updatePhilosophy(idx, "philosophy_key", e.target.value)}
                        placeholder="Nama Nilai / Judul Filosofi (Contoh: Moden / Integritas)"
                        className="font-bold text-slate-900 bg-white"
                      />
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removePhilosophy(idx)}
                      disabled={philosophies.length <= 1}
                      className="text-slate-400 hover:text-red-500 hover:bg-red-50 flex-shrink-0"
                      title="Hapus item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <div>
                    <Textarea
                      value={item.philosophy_value}
                      onChange={(e) => updatePhilosophy(idx, "philosophy_value", e.target.value)}
                      placeholder="Penjelasan makna atau uraian nilai perusahaan..."
                      rows={2}
                      className="bg-white text-sm text-slate-700"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-orange-100 pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="p-2 rounded-lg bg-orange-100 text-orange-600">
                    <MessageSquareText className="w-5 h-5" />
                  </span>
                  <div>
                    <CardTitle className="font-black text-slate-900 text-lg">Google Reviews</CardTitle>
                    <CardDescription>
                      Review yang ditampilkan di panel publik dan dapat dikelola langsung dari sini
                    </CardDescription>
                  </div>
                </div>
              </div>

              {/* Add Review Form */}
              <div className="bg-orange-50/50 rounded-xl p-4 border border-orange-200 mb-6">
                <h4 className="font-bold text-slate-900 mb-4">Tambah Review Baru</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="font-semibold text-slate-700">Nama</Label>
                    <Input
                      value={reviewForm.name}
                      onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                      placeholder="Contoh: Budi Santoso"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-semibold text-slate-700">Lokasi</Label>
                    <Input
                      value={reviewForm.location}
                      onChange={(e) => setReviewForm({ ...reviewForm, location: e.target.value })}
                      placeholder="Contoh: Jakarta"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="font-semibold text-slate-700">Rating</Label>
                  <Select value={reviewForm.rating.toString()} onValueChange={(value) => setReviewForm({ ...reviewForm, rating: Number(value) })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih rating" />
                    </SelectTrigger>
                    <SelectContent>
                      {[5, 4, 3, 2, 1].map((rating) => (
                        <SelectItem key={rating} value={rating.toString()}>
                          {rating} Bintang
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="font-semibold text-slate-700">Review</Label>
                  <Textarea
                    value={reviewForm.review_text}
                    onChange={(e) => setReviewForm({ ...reviewForm, review_text: e.target.value })}
                    placeholder="Tulis review..."
                    rows={3}
                  />
                </div>
                <Button onClick={handleAddReview} disabled={reviewSaving} className="w-full bg-orange-500 hover:bg-orange-600">
                  {reviewSaving ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Menyimpan...
                    </>
                  ) : (
                    "Tambah Review"
                  )}
                </Button>
              </div>

              {/* Reviews List */}
              <div>
                <h4 className="font-bold text-slate-900 mb-4">Daftar Review</h4>
                {reviewLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
                    <span className="ml-3 text-slate-600">Memuat data...</span>
                  </div>
                ) : reviews.length === 0 ? (
                  <div className="text-center py-8 text-slate-500">
                    Belum ada review. Tambahkan review pertama di atas.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {reviews.map((review) => (
                      <div key={review.id} className="p-4 rounded-lg bg-white border border-orange-100">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h5 className="font-bold text-slate-900">{review.name}</h5>
                              {renderStars(review.rating)}
                            </div>
                            <p className="text-xs text-slate-500">{review.location}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteReview(review.id)}
                            className="text-slate-500 hover:text-red-500 flex-shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span className="sr-only">Hapus</span>
                          </Button>
                        </div>
                        <p className="text-sm text-slate-600">{review.review_text}</p>
                        <p className="text-xs text-slate-400 mt-2">
                          {new Date(review.created_at).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 4. Struktur Organisasi Card */}
        <Card id="struktur" className="bg-white rounded-2xl shadow-sm border border-border scroll-mt-24">
          <CardHeader className="border-b border-slate-100 pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-lg bg-orange-100 text-orange-600">
                  <Users className="w-5 h-5" />
                </span>
                <div>
                  <CardTitle className="font-black text-slate-900 text-lg">4. Struktur Organisasi</CardTitle>
                  <CardDescription>Kelola susunan hierarki pimpinan dan tim manajemen CV Modern Jaya Baru</CardDescription>
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addExecutive}
                className="border-orange-300 text-orange-600 hover:bg-orange-50 font-semibold"
              >
                <Plus className="w-4 h-4 mr-1.5" />
                Tambah Jabatan
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-3">
              {executives.map((exec, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-orange-50/60 border border-orange-200">
                  <div className="w-9 h-9 rounded-lg bg-orange-500 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                    {idx + 1}
                  </div>
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <Input
                      value={exec.role}
                      onChange={(e) => updateExecutive(idx, "role", e.target.value)}
                      className="text-sm font-bold text-slate-900 bg-white"
                      placeholder="Nama Jabatan (misal: Direktur Utama)"
                    />
                    <Input
                      value={exec.name}
                      onChange={(e) => updateExecutive(idx, "name", e.target.value)}
                      className="text-sm text-slate-700 bg-white"
                      placeholder="Nama Pejabat"
                    />
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeExecutive(idx)}
                    className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 flex-shrink-0"
                    title="Hapus"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminPerusahaan;