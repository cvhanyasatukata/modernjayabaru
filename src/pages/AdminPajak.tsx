import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface PajakItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

interface NewPajakForm {
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

const AdminPajak = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [sessionChecked, setSessionChecked] = useState(false);
  const [isSessionLoading, setIsSessionLoading] = useState(true);

  const [pajak, setPajak] = useState<PajakItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [newPajak, setNewPajak] = useState<NewPajakForm>({
    title: "",
    excerpt: "",
    date: "",
    category: "",
  });

  // Check auth session on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) {
          console.error("Session check error:", sessionError);
        }
        
        if (!session) {
          navigate("/admin/login", { replace: true });
          return;
        }
        
        setSessionChecked(true);
      } catch (err) {
        console.error("Error checking session:", err);
        navigate("/admin/login", { replace: true });
      } finally {
        setIsSessionLoading(false);
      }
    };
    
    checkSession();
  }, [navigate]);

  useEffect(() => {
    if (sessionChecked) {
      fetchPajak();
    }
  }, [sessionChecked]);

  const fetchPajak = async () => {
    try {
      const { data, error } = await supabase.from("pajak").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      if (data) setPajak(data);
    } catch (error) {
      console.error("Error fetching pajak:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      await supabase.from("pajak").upsert(pajak);
      toast({
        title: "Berhasil!",
        description: "Data pajak berhasil disimpan dan tersinkronisasi dengan panel publik.",
      });
    } catch (error) {
      console.error("Error saving pajak:", error);
      toast({
        title: "Error",
        description: "Gagal menyimpan data pajak.",
        variant: "destructive",
      });
    }
  };

  const handleAddPajak = async () => {
    try {
      const { data, error } = await supabase
        .from("pajak")
        .insert(newPajak)
        .select()
        .single();

      if (error) throw error;

      if (data) {
        setPajak([data as PajakItem, ...pajak]);
        setNewPajak({
          title: "",
          excerpt: "",
          date: "",
          category: "",
        });
        toast({
          title: "Berhasil!",
          description: "Data pajak baru berhasil ditambahkan dan tersinkronisasi dengan panel publik.",
        });
      }
    } catch (error) {
      console.error("Error adding pajak:", error);
      toast({
        title: "Error",
        description: "Gagal menambahkan data pajak.",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase.from("pajak").delete().eq("id", id);
      if (error) throw error;
      setPajak(pajak.filter((p) => p.id !== id));
      toast({
        title: "Dihapus",
        description: "Data pajak berhasil dihapus dari panel publik.",
      });
    } catch (error) {
      console.error("Error deleting pajak:", error);
      toast({
        title: "Error",
        description: "Gagal menghapus data pajak.",
        variant: "destructive",
      });
    }
  };

  if (isSessionLoading) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p className="text-slate-600">Memeriksa sesi login...</p>
          </div>
        </div>
      );
    }
  
    if (!sessionChecked) {
      return null;
    }
  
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
            <FileText className="w-6 h-6 text-orange-500" />
            <span className="text-xl font-black text-slate-900">Kelola Pajak</span>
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
            <CardTitle className="font-black text-slate-900">Daftar Pajak</CardTitle>
            <CardDescription>Kelola informasi pajak CV Modern Jaya Baru</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pajak.map((item) => (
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
            <CardTitle className="font-black text-slate-900">Tambah Data Pajak</CardTitle>
            <CardDescription>Data akan langsung tersinkronisasi ke panel publik setelah disimpan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Judul</Label>
                <Input
                  value={newPajak.title}
                  onChange={(e) => setNewPajak({ ...newPajak, title: e.target.value })}
                  placeholder="Contoh: Perubahan Tarif Pajak"
                />
              </div>
              <div className="space-y-2">
                <Label>Kategori</Label>
                <Input
                  value={newPajak.category}
                  onChange={(e) => setNewPajak({ ...newPajak, category: e.target.value })}
                  placeholder="Contoh: Regulasi"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Ekstrak</Label>
              <Textarea
                value={newPajak.excerpt}
                onChange={(e) => setNewPajak({ ...newPajak, excerpt: e.target.value })}
                placeholder="Ringkasan informasi pajak..."
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label>Tanggal</Label>
              <Input
                value={newPajak.date}
                onChange={(e) => setNewPajak({ ...newPajak, date: e.target.value })}
                placeholder="Contoh: 15 Januari 2024"
              />
            </div>
            <Button onClick={handleAddPajak} className="w-full bg-orange-500 hover:bg-orange-600">
              <Save className="w-4 h-4 mr-2" />
              Tambah Data Pajak
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminPajak;