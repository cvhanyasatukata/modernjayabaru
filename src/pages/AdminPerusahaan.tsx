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
  ShieldCheck,
  MessageSquareText,
  Award,
  Network,
  Edit,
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
  google_maps_url: string;
}

interface Executive {
  id: string;
  role: string;
  name: string;
  sort_order: number;
}

interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  review_text: string;
  image_url: string | null;
  created_at: string;
}

interface EditReviewFormProps {
  editingReviewId: string;
  reviews: Review[];
  setReviews: React.Dispatch<React.SetStateAction<Review[]>>;
  onCancel: () => void;
  onSave: (id: string, updates: Partial<Review>) => void;
}

const EditReviewForm: React.FC<EditReviewFormProps> = ({
  editingReviewId,
  reviews,
  setReviews,
  onCancel,
  onSave,
}) => {
  const editingReview = reviews.find((r) => r.id === editingReviewId);
  if (!editingReview) return null;

  return (
    <div className="space-y-4 mb-6">
      <div className="space-y-2">
        <Label className="font-semibold text-slate-700">Nama Penulis</Label>
        <Input
          value={editingReview.name}
          onChange={(e) => {
            const updated = reviews.map((r) =>
              r.id === editingReviewId ? { ...r, name: e.target.value } : r
            );
            setReviews(updated);
          }}
        />
      </div>
      <div className="space-y-2">
        <Label className="font-semibold text-slate-700">Lokasi</Label>
        <Input
          value={editingReview.location}
          onChange={(e) => {
            const updated = reviews.map((r) =>
              r.id === editingReviewId ? { ...r, location: e.target.value } : r
            );
            setReviews(updated);
          }}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="font-semibold text-slate-700">Rating (1-5)</Label>
          <Select
            value={editingReview.rating.toString()}
            onValueChange={(value) => {
              const updated = reviews.map((r) =>
                r.id === editingReviewId ? { ...r, rating: parseInt(value) } : r
              );
              setReviews(updated);
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Pilih rating" />
            </SelectTrigger>
            <SelectContent className="w-full">
              {[1, 2, 3, 4, 5].map((rating) => (
                <SelectItem key={rating.toString()} value={rating.toString()}>
                  {rating} Bintang
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label className="font-semibold text-slate-700">URL Gambar (opsional)</Label>
          <Input
            value={editingReview.image_url || ""}
            onChange={(e) => {
              const updated = reviews.map((r) =>
                r.id === editingReviewId ? { ...r, image_url: e.target.value || null } : r
              );
              setReviews(updated);
            }}
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label className="font-semibold text-slate-700">Teks Ulasan</Label>
        <Textarea
          value={editingReview.review_text}
          onChange={(e) => {
            const updated = reviews.map((r) =>
              r.id === editingReviewId ? { ...r, review_text: e.target.value } : r
            );
            setReviews(updated);
          }}
          rows={4}
        />
      </div>
      <div className="flex justify-end space-x-3">
        <Button variant="outline" onClick={onCancel}>
          Batal
        </Button>
        <Button onClick={() => onSave(editingReviewId, editingReview)}>
          <Save className="w-4 h-4 mr-2" /> Simpan Perubahan
        </Button>
      </div>
    </div>
  );
};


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
  const [googleMapsUrl, setGoogleMapsUrl] = useState("");

  // Executives state
    const [executives, setExecutives] = useState<Executive[]>([]);
  
    // Reviews state
    const [reviews, setReviews] = useState<Review[]>([]);
    const [newReview, setNewReview] = useState<Omit<Review, "id" | "created_at">>({
      name: "",
      location: "",
      rating: 5,
      review_text: "",
      image_url: null,
    });
    const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  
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
              setGoogleMapsUrl(profileData.google_maps_url || "");
            }

      // 2. Fetch executives
      const { data: execData, error: execError } = await supabase
        .from("company_executives")
        .select("*")
        .order("sort_order", { ascending: true });

      if (execData) {
        setExecutives(execData);
      }

      // 3. Fetch reviews
      const { data: reviewsData, error: reviewsError } = await supabase
        .from("google_reviews")
        .select("*")
        .order("created_at", { ascending: false });

      if (reviewsData) {
        setReviews(reviewsData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      toast({
        title: "Gagal",
        description: "Gagal memuat data perusahaan.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
      if (saving) return; // Cegah double submit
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
                    google_maps_url: googleMapsUrl,
                    updated_at: new Date().toISOString(),
                  });
  
        if (profileError) throw profileError;
  
        // 2. Save executives - Hapus dulu, lalu insert
        const { error: deleteError } = await supabase.from("company_executives").delete().neq("id", "");
        if (deleteError) throw deleteError;
  
        const validExecs = executives.filter((exec) => exec.name.trim() !== "" && exec.role.trim() !== "");
  
        if (validExecs.length > 0) {
          const { error: execError } = await supabase.from("company_executives").insert(
            validExecs.map((exec, idx) => ({
              role: exec.role,
              name: exec.name,
              sort_order: idx + 1,
            }))
          );
  
          if (execError) throw execError;
        }
  
        toast({
          title: "Berhasil!",
          description: "Data perusahaan (Profil, Visi & Misi, dan Struktur) sudah disimpan dan tersinkronisasi!",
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
  
    // Executive handlers
        const updateExecutiveById = (id: string, field: keyof Executive, value: string) => {
          setExecutives((prev) =>
            prev.map((exec) => (exec.id === id ? { ...exec, [field]: value } : exec))
          );
        };
    
        const addExecutive = () => {
          setExecutives([
            ...executives,
            { id: `temp-${Date.now()}`, role: "", name: "", sort_order: executives.length + 1 },
          ]);
        };
    
        const removeExecutiveById = (id: string) => {
          if (executives.length <= 1) return;
          const updated = executives.filter((exec) => exec.id !== id);
          setExecutives(updated);
        };
  
    // Review handlers
    const handleAddReview = async () => {
      try {
        const { error } = await supabase.from("google_reviews").insert({
          ...newReview,
          created_at: new Date().toISOString(),
        });
        if (error) throw error;
        toast({ title: "Berhasil", description: "Review berhasil ditambahkan" });
        setNewReview({ name: "", location: "", rating: 5, review_text: "", image_url: null });
      } catch (error) {
        console.error("Error adding review:", error);
        toast({ title: "Gagal", description: "Gagal menambahkan review", variant: "destructive" });
      }
    };
  
    const handleUpdateReview = async (id: string, updates: Partial<Review>) => {
      try {
        const { error } = await supabase.from("google_reviews").update(updates).eq("id", id);
        if (error) throw error;
        toast({ title: "Berhasil", description: "Review berhasil diperbarui" });
        setEditingReviewId(null);
      } catch (error) {
        console.error("Error updating review:", error);
        toast({ title: "Gagal", description: "Gagal memperbarui review", variant: "destructive" });
      }
    };
  
    const handleDeleteReview = async (id: string) => {
      if (!window.confirm("Yakin ingin menghapus review ini?")) return;
      try {
        const { error } = await supabase.from("google_reviews").delete().eq("id", id);
        if (error) throw error;
        toast({ title: "Berhasil", description: "Review berhasil dihapus" });
      } catch (error) {
        console.error("Error deleting review:", error);
        toast({ title: "Gagal", description: "Gagal menghapus review", variant: "destructive" });
      }
    };
  
    // Real-time subscription for reviews
    useEffect(() => {
      const channel = supabase
        .channel("google_reviews-realtime")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "google_reviews" },
          (payload) => {
            if (payload.eventType === "DELETE") {
              setReviews((current) =>
                current.filter((r) => r.id !== payload.old.id)
              );
            } else if (payload.eventType === "INSERT") {
              setReviews((current) => [payload.new as Review, ...current]);
            } else if (payload.eventType === "UPDATE") {
              setReviews((current) =>
                current.map((r) => (r.id === payload.new.id ? (payload.new as Review) : r))
              );
            }
          }
        )
        .subscribe();
  
      return () => {
        supabase.removeChannel(channel);
      };
    }, []);
  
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
                          <p className="text-xs text-slate-500">Profil, Visi Misi & Struktur Organisasi</p>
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
                      href="#struktur"
                      className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition flex items-center gap-1.5"
                    >
                      <Users className="w-3.5 h-3.5 text-orange-500" />
                      3. Struktur Organisasi
                    </a>
                    <a
                      href="#google-reviews"
                      className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition flex items-center gap-1.5"
                    >
                      <MessageSquareText className="w-3.5 h-3.5 text-orange-500" />
                      4. Google Reviews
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
                        <div className="space-y-2">
                          <Label className="font-semibold text-slate-700">URL Google Maps</Label>
                          <Input
                            value={googleMapsUrl}
                            onChange={(e) => setGoogleMapsUrl(e.target.value)}
                            placeholder="https://maps.app.goo.gl/..."
                          />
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

        {/* 3. Struktur Organisasi Card */}
        <Card id="struktur" className="bg-white rounded-2xl shadow-sm border border-border scroll-mt-24">
          <CardHeader className="border-b border-slate-100 pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-lg bg-orange-100 text-orange-600">
                  <Users className="w-5 h-5" />
                </span>
                <div>
                  <CardTitle className="font-black text-slate-900 text-lg">3. Struktur Organisasi</CardTitle>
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
                  {executives.map((exec) => (
                    <div key={exec.id} className="flex items-center gap-3 p-3 rounded-xl bg-orange-50/60 border border-orange-200">
                      <div className="w-9 h-9 rounded-lg bg-orange-500 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                        {executives.findIndex((e) => e.id === exec.id) + 1}
                      </div>
                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <Input
                          value={exec.role}
                          onChange={(e) => updateExecutiveById(exec.id, "role", e.target.value)}
                          className="text-sm font-bold text-slate-900 bg-white"
                          placeholder="Nama Jabatan (misal: Direktur Utama)"
                        />
                        <Input
                          value={exec.name}
                          onChange={(e) => updateExecutiveById(exec.id, "name", e.target.value)}
                          className="text-sm text-slate-700 bg-white"
                          placeholder="Nama Pejabat"
                        />
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeExecutiveById(exec.id)}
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
          
                  {/* 4. Google Reviews Card */}
                  <Card id="google-reviews" className="bg-white rounded-2xl shadow-sm border border-border scroll-mt-24">
                    <CardHeader className="border-b border-slate-100 pb-4">
                      <div className="flex items-center gap-2">
                        <span className="p-2 rounded-lg bg-orange-100 text-orange-600">
                          <MessageSquareText className="w-5 h-5" />
                        </span>
                        <div>
                          <CardTitle className="font-black text-slate-900 text-lg">4. Google Reviews</CardTitle>
                          <CardDescription>Kelola ulasan Google yang ditampilkan di halaman publik</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                      {/* Add Review Form */}
                      {editingReviewId === null && (
                        <div className="space-y-4 mb-6">
                          <div className="space-y-2">
                            <Label className="font-semibold text-slate-700">Nama Penulis</Label>
                            <Input
                              value={newReview.name}
                              onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="font-semibold text-slate-700">Lokasi</Label>
                            <Input
                              value={newReview.location}
                              onChange={(e) => setNewReview({ ...newReview, location: e.target.value })}
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label className="font-semibold text-slate-700">Rating (1-5)</Label>
                              <Select
                                value={newReview.rating.toString()}
                                onValueChange={(value) => setNewReview({ ...newReview, rating: parseInt(value) })}
                              >
                                <SelectTrigger className="w-full">
                                  <SelectValue placeholder="Pilih rating" />
                                </SelectTrigger>
                                <SelectContent className="w-full">
                                  {[1, 2, 3, 4, 5].map((rating) => (
                                    <SelectItem key={rating.toString()} value={rating.toString()}>
                                      {rating} Bintang
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label className="font-semibold text-slate-700">URL Gambar (opsional)</Label>
                              <Input
                                value={newReview.image_url || ""}
                                onChange={(e) => setNewReview({ ...newReview, image_url: e.target.value || null })}
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label className="font-semibold text-slate-700">Teks Ulasan</Label>
                            <Textarea
                              value={newReview.review_text}
                              onChange={(e) => setNewReview({ ...newReview, review_text: e.target.value })}
                              rows={4}
                            />
                          </div>
                          <div className="flex justify-end space-x-3">
                            <Button variant="outline" onClick={() => setNewReview({ name: "", location: "", rating: 5, review_text: "", image_url: null })}>
                              Batal
                            </Button>
                            <Button onClick={handleAddReview}>
                              <Plus className="w-4 h-4 mr-2" /> Tambah Review
                            </Button>
                          </div>
                        </div>
                      )}
                      
                      {/* Edit Review Form */}
                      {editingReviewId !== null && (
                        <EditReviewForm
                          editingReviewId={editingReviewId}
                          reviews={reviews}
                          setReviews={setReviews}
                          onCancel={() => setEditingReviewId(null)}
                          onSave={handleUpdateReview}
                        />
                      )}
                      
                      {/* Reviews List */}
                      <div className="mt-6">
                        <h3 className="text-lg font-semibold mb-4">Daftar Ulasan</h3>
                        {reviews.length === 0 ? (
                          <div className="text-center py-8">
                            <p className="text-slate-500">Belum ada ulasan Google. Tambah ulasan pertama di atas.</p>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            {reviews.map((review) => (
                              <div key={review.id} className="p-4 bg-gray-50 rounded-lg border border-slate-200">
                                <div className="flex justify-between items-start mb-3">
                                  <div className="flex-1">
                                    <h4 className="font-medium text-slate-900">{review.name}</h4>
                                    <p className="text-sm text-slate-600">{review.location}</p>
                                  </div>
                                  <div className="flex items-center space-x-2 text-sm">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <span key={star} className={star <= review.rating ? "text-orange-400" : "text-slate-300"}>
                                        ★
                                      </span>
                                    ))}
                                  </div>
                                  <div className="flex items-center space-x-2 text-xs">
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => {
                                        setNewReview({
                                          name: review.name,
                                          location: review.location,
                                          rating: review.rating,
                                          review_text: review.review_text,
                                          image_url: review.image_url,
                                        });
                                        setEditingReviewId(review.id);
                                      }}
                                    >
                                      <Edit className="w-4 h-4 mr-1" /> Edit
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleDeleteReview(review.id)}
                                      className="text-red-600 hover:text-red-800"
                                    >
                                      <Trash2 className="w-4 h-4 mr-1" /> Hapus
                                    </Button>
                                  </div>
                                </div>
                                <div className="mt-3">
                                  <p className="text-slate-700 whitespace-pre-line">{review.review_text}</p>
                                </div>
                                {review.image_url && (
                                  <div className="mt-3">
                                    <img
                                      src={review.image_url}
                                      alt="Review image"
                                      className="max-w-xs rounded border"
                                    />
                                  </div>
                                )}
                                <div className="mt-2 text-xs text-slate-500">
                                  {new Date(review.created_at).toLocaleDateString("id-ID", {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            );
          };

export default AdminPerusahaan;