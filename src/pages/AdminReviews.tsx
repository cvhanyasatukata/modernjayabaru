import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MessageSquareText, ArrowLeft, Save, Star, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface GoogleReview {
  id: string;
  name: string;
  location: string;
  rating: number;
  review_text: string;
  image_url: string | null;
  created_at: string;
  user_id: string | null;
}

const AdminReviews = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [reviews, setReviews] = useState<GoogleReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    rating: 5,
    review_text: "",
  });

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("google_reviews")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setReviews(data || []);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      toast({
        title: "Gagal",
        description: "Gagal memuat data review.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddReview = async () => {
    if (!formData.name || !formData.location || !formData.review_text) {
      toast({
        title: "Validasi Gagal",
        description: "Semua field wajib diisi.",
        variant: "destructive",
      });
      return;
    }

    try {
      setSaving(true);
      const { error } = await supabase.from("google_reviews").insert({
        name: formData.name,
        location: formData.location,
        rating: formData.rating,
        review_text: formData.review_text,
        user_id: null,
        image_url: null,
      });

      if (error) throw error;

      toast({
        title: "Berhasil",
        description: "Review berhasil ditambahkan.",
      });

      setFormData({ name: "", location: "", rating: 5, review_text: "" });
      fetchReviews();
    } catch (error) {
      console.error("Error adding review:", error);
      toast({
        title: "Gagal",
        description: "Gagal menambahkan review.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (!confirm("Yakin ingin menghapus review ini?")) return;

    try {
      const { error } = await supabase.from("google_reviews").delete().eq("id", id);
      if (error) throw error;

      toast({
        title: "Berhasil",
        description: "Review berhasil dihapus dan perubahan langsung tersinkronisasi ke halaman publik.",
      });
      fetchReviews();
    } catch (error) {
      console.error("Error deleting review:", error);
      toast({
        title: "Gagal",
        description: "Gagal menghapus review. Pastikan Anda sudah login sebagai admin.",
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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-border p-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate("/admin/dashboard")}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <MessageSquareText className="w-6 h-6 text-orange-500" />
            <span className="text-xl font-black text-slate-900">Kelola Google Reviews</span>
          </div>
          <Button onClick={fetchReviews} variant="outline" className="border-orange-200 text-orange-600 hover:bg-orange-50">
            <Loader2 className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 sm:p-8 lg:p-8 space-y-6">
        {/* Add Review Form */}
        <Card className="bg-white rounded-2xl shadow-sm border border-border">
          <CardHeader>
            <CardTitle className="font-black text-slate-900">Tambah Review</CardTitle>
            <CardDescription>Tambah review baru yang akan ditampilkan di halaman publik</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Nama</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Contoh: Budi Santoso"
                />
              </div>
              <div className="space-y-2">
                <Label>Lokasi</Label>
                <Input
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Contoh: Jakarta"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Rating</Label>
              <Select value={formData.rating.toString()} onValueChange={(value) => setFormData({ ...formData, rating: Number(value) })}>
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
              <Label>Review</Label>
              <Textarea
                value={formData.review_text}
                onChange={(e) => setFormData({ ...formData, review_text: e.target.value })}
                placeholder="Tulis review..."
                rows={4}
              />
            </div>
            <Button onClick={handleAddReview} disabled={saving} className="w-full bg-orange-500 hover:bg-orange-600">
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Menyimpan...
                </>
              ) : (
                "Tambah Review"
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Reviews List */}
        <Card className="bg-white rounded-2xl shadow-sm border border-border">
          <CardHeader>
            <CardTitle className="font-black text-slate-900">Daftar Review</CardTitle>
            <CardDescription>Review yang ditampilkan di halaman publik (tersinkronisasi)</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
                <span className="ml-3 text-slate-600">Memuat data...</span>
              </div>
            ) : reviews.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                Belum ada review. Tambahkan review pertama di atas.
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="p-4 rounded-lg bg-orange-50 border border-orange-100">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold text-slate-900">{review.name}</h4>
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
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminReviews;