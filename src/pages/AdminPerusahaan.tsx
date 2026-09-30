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
  Award,
  Network,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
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
  
      const [loading, setLoading] = useState(true);
      const [saving, setSaving] = useState(false);

  useEffect(() => {
      fetchData();
  
      // Real-time subscription for company_profile
      const profileChannel = supabase
        .channel("company_profile-realtime-admin")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "company_profile" },
          (payload) => {
            const newProfile = payload.new as CompanyProfile;
            if (payload.eventType !== "DELETE") {
              setCompanyName(newProfile.company_name || "");
              setFoundedDate(newProfile.founded_date || "");
              setAktaNo(newProfile.akta_no || "");
              setAktaUpdate(newProfile.akta_update || "");
              setDescription(newProfile.description || "");
              setVisi(newProfile.visi || "");
              setMisi(newProfile.misi || "");
              setGoogleMapsUrl(newProfile.google_maps_url || "");
            }
          }
        )
        .subscribe();
  
      // Real-time subscription for company_executives
      const executivesChannel = supabase
        .channel("company_executives-realtime-admin")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "company_executives" },
          (payload) => {
            if (payload.eventType === "DELETE") {
              setExecutives((current) =>
                current.filter((exec) => exec.id !== payload.old.id)
              );
            } else if (payload.eventType === "INSERT") {
              setExecutives((current) => {
                // Cegah duplikat: jangan tambah jika id sudah ada
                const exists = current.some((exec) => exec.id === payload.new.id);
                if (exists) return current;
                return [...current, payload.new as Executive];
              });
            } else if (payload.eventType === "UPDATE") {
              setExecutives((current) =>
                current.map((exec) => (exec.id === payload.new.id ? (payload.new as Executive) : exec))
              );
            }
          }
        )
        .subscribe();
  
      return () => {
        supabase.removeChannel(profileChannel);
        supabase.removeChannel(executivesChannel);
      };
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
  
          // 1. Save company profile - fetch existing ID dulu, lalu update atau insert
                  const { data: existingProfile } = await supabase
                    .from("company_profile")
                    .select("id")
                    .limit(1);
          
                  let profileError;
                  if (existingProfile && existingProfile.length > 0) {
                    // Update existing profile
                    const result = await supabase
                      .from("company_profile")
                      .update({
                        company_name: companyName,
                        founded_date: foundedDate,
                        akta_no: aktaNo,
                        akta_update: aktaUpdate,
                        description: description,
                        visi: visi,
                        misi: misi,
                        google_maps_url: googleMapsUrl,
                        updated_at: new Date().toISOString(),
                      })
                      .eq("id", existingProfile[0].id);
                    profileError = result.error;
                  } else {
                    // Insert new profile
                    const result = await supabase
                      .from("company_profile")
                      .insert({
                        company_name: companyName,
                        founded_date: foundedDate,
                        akta_no: aktaNo,
                        akta_update: aktaUpdate,
                        description: description,
                        visi: visi,
                        misi: misi,
                        google_maps_url: googleMapsUrl,
                      });
                    profileError = result.error;
                  }
          
                  if (profileError) throw profileError;
  
          // 2. Save executives - Hapus dulu, lalu insert
          // Ambil ID existing dulu, lalu delete berdasarkan ID tersebut
          const { data: existingExecs, error: fetchError } = await supabase
            .from("company_executives")
            .select("id");
  
          if (fetchError) throw fetchError;
  
          if (existingExecs && existingExecs.length > 0) {
            const ids = existingExecs.map((e) => e.id);
            const { error: deleteError } = await supabase
              .from("company_executives")
              .delete()
              .in("id", ids);
            if (deleteError) throw deleteError;
          }
  
          const validExecs = executives.filter(
            (exec) => exec.name.trim() !== "" && exec.role.trim() !== ""
          );
  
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
        } catch (error: any) {
          console.error("Error saving data:", error);
          toast({
            title: "Gagal",
            description: error?.message || error?.details || "Gagal menyimpan data perusahaan.",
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
          
                </div>
              </div>
            );
          };

export default AdminPerusahaan;