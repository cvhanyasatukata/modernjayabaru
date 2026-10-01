import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, ArrowLeft, Save, Trash2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface KontakItem {
  id: string;
  alamat: string;
  telefon: string;
  email: string;
  kode_pos: string;
  jam_kerja: string;
}

interface NewKontakForm {
  alamat: string;
  telefon: string;
  email: string;
  kode_pos: string;
  jam_kerja: string;
}

const AdminKontak = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [sessionChecked, setSessionChecked] = useState(false);
  const [isSessionLoading, setIsSessionLoading] = useState(true);

  const [kontak, setKontak] = useState<KontakItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [newKontak, setNewKontak] = useState<NewKontakForm>({
    alamat: "",
    telefon: "",
    email: "",
    kode_pos: "",
    jam_kerja: "",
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
      fetchKontak();
    }
  }, [sessionChecked]);

  const fetchKontak = async () => {
      try {
        const { data, error } = await supabase.from("kontak").select("*").order("updated_at", { ascending: false });
        if (error) throw error;
        if (data) setKontak(data);
      } catch (error) {
        console.error("Error fetching kontak:", error);
        toast({
          title: "Error",
          description: "Gagal memuat data kontak: " + (error instanceof Error ? error.message : "Unknown error"),
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

  const handleSave = async () => {
    try {
      await supabase.from("kontak").upsert(kontak);
      toast({
        title: "Berhasil!",
        description: "Data kontak berhasil disimpan dan tersinkronisasi dengan panel publik.",
      });
    } catch (error) {
      console.error("Error saving kontak:", error);
      toast({
        title: "Error",
        description: "Gagal menyimpan data kontak.",
        variant: "destructive",
      });
    }
  };

  const handleAddKontak = async () => {
    try {
      const { data, error } = await supabase
        .from("kontak")
        .insert(newKontak)
        .select()
        .single();

      if (error) throw error;

      if (data) {
        setKontak([data as KontakItem, ...kontak]);
        setNewKontak({
          alamat: "",
          telefon: "",
          email: "",
          kode_pos: "",
          jam_kerja: "",
        });
        toast({
          title: "Berhasil!",
          description: "Data kontak baru berhasil ditambahkan dan tersinkronisasi dengan panel publik.",
        });
      }
    } catch (error) {
      console.error("Error adding kontak:", error);
      toast({
        title: "Error",
        description: "Gagal menambahkan data kontak.",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase.from("kontak").delete().eq("id", id);
      if (error) throw error;
      setKontak(kontak.filter((k) => k.id !== id));
      toast({
        title: "Dihapus",
        description: "Data kontak berhasil dihapus dari panel publik.",
      });
    } catch (error) {
      console.error("Error deleting kontak:", error);
      toast({
        title: "Error",
        description: "Gagal menghapus data kontak.",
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
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-slate-500">Memuat data...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 p-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate("/admin/dashboard")}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <MapPin className="w-6 h-6 text-orange-500" />
            <span className="text-xl font-black text-slate-900">Kelola Kontak</span>
          </div>
          <Button onClick={handleSave} className="bg-orange-500 hover:bg-orange-600">
            <Save className="w-4 h-4 mr-2" />
            Simpan
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 sm:p-8 lg:p-8 space-y-6">
        <Card className="bg-white rounded-2xl shadow-sm border border-slate-200">
          <CardHeader>
            <CardTitle className="font-black text-slate-900">Daftar Kontak</CardTitle>
            <CardDescription>Kelola informasi kontak CV Modern Jaya Baru</CardDescription>
          </CardHeader>
          <CardContent>
                                <div className="space-y-4">
                                  {kontak.length === 0 ? (
                                    <div className="text-center py-8 text-slate-500">
                                      Belum ada data kontak. Silakan tambah data kontak pertama.
                                    </div>
                                  ) : (
                                    kontak.map((item) => (
                                      <div key={item.id} className="p-4 rounded-lg bg-orange-50 border border-orange-100">
                                        <div className="flex items-center justify-between mb-3">
                                          <div>
                                            <h4 className="font-bold text-slate-900">{item.alamat}</h4>
                                            <p className="text-xs text-orange-500 mt-1">{item.telefon} | {item.email}</p>
                                            <p className="text-xs text-slate-500 mt-1">Kode Pos: {item.kode_pos}</p>
                                          </div>
                                          <div className="flex items-center gap-2">
                                            <span className="text-xs font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded">
                                              {item.kode_pos}
                                            </span>
                                            <button
                                              onClick={() => handleDelete(item.id)}
                                              className="text-orange-500 hover:text-orange-600 text-sm"
                                            >
                                              <Trash2 className="w-4 h-4" />
                                            </button>
                                          </div>
                                        </div>
                                        <p className="text-sm text-slate-500">
                                          Jam Kerja: {item.jam_kerja}
                                        </p>
                                      </div>
                                    ))
                                  )}
                                </div>
                              </CardContent>
                            </Card>

        <Card className="bg-white rounded-2xl shadow-sm border border-slate-200">
          <CardHeader>
            <CardTitle className="font-black text-slate-900">Tambah Data Kontak</CardTitle>
            <CardDescription>Data akan langsung tersinkronisasi ke panel publik setelah disimpan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Alamat</Label>
              <Textarea
                value={newKontak.alamat}
                onChange={(e) => setNewKontak({ ...newKontak, alamat: e.target.value })}
                placeholder="Contoh: Jl. Raya No. 123, Kelurahan, Kecamatan, Kota"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Telepon</Label>
                <Input
                  value={newKontak.telefon}
                  onChange={(e) => setNewKontak({ ...newKontak, telefon: e.target.value })}
                  placeholder="Contoh: 021-1234567"
                />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  value={newKontak.email}
                  onChange={(e) => setNewKontak({ ...newKontak, email: e.target.value })}
                  placeholder="Contoh: info@modernjaya.com"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Kode Pos</Label>
                <Input
                  value={newKontak.kode_pos}
                  onChange={(e) => setNewKontak({ ...newKontak, kode_pos: e.target.value })}
                  placeholder="Contoh: 23320"
                />
              </div>
              <div className="space-y-2">
                <Label>Jam Kerja</Label>
                <Input
                  value={newKontak.jam_kerja}
                  onChange={(e) => setNewKontak({ ...newKontak, jam_kerja: e.target.value })}
                  placeholder="Contoh: Senin - Sabtu: 08.30 - 17.30 WIB"
                />
              </div>
            </div>
            <Button onClick={handleAddKontak} className="w-full bg-orange-500 hover:bg-orange-600">
              <Save className="w-4 h-4 mr-2" />
              Tambah Data Kontak
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminKontak;