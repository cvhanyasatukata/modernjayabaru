import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, ArrowLeft, Save, Users, Plus, Trash2, Loader2 } from "lucide-react";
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
}

interface Executive {
  id: string;
  role: string;
  name: string;
  sort_order: number;
}

const AdminPerusahaan = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  // Company profile state
  const [companyName, setCompanyName] = useState("");
  const [foundedDate, setFoundedDate] = useState("");
  const [aktaNo, setAktaNo] = useState("");
  const [aktaUpdate, setAktaUpdate] = useState("");
  const [description, setDescription] = useState("");
  const [visi, setVisi] = useState("");
  const [misi, setMisi] = useState("");

  // Executives state
  const [executives, setExecutives] = useState<Executive[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Fetch company profile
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

      // Fetch executives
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
        description: "Gagal memuat data.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      // Save company profile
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

      // Save executives
      // First delete existing executives
      await supabase.from("company_executives").delete().neq("id", "00000000-0000-0000-0000-000000000000");

      // Then insert new executives
      const { error: execError } = await supabase
        .from("company_executives")
        .insert(
          executives.map((exec, idx) => ({
            id: exec.id || `exec-${idx}`,
            role: exec.role,
            name: exec.name,
            sort_order: idx + 1,
          }))
        );

      if (execError) throw execError;

      toast({
        title: "Berhasil!",
        description: "Data perusahaan berhasil disimpan dan tersinkronisasi dengan panel publik.",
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-slate-600">Memuat data...</p>
        </div>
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
            <Building2 className="w-6 h-6 text-orange-500" />
            <span className="text-xl font-black text-slate-900">Kelola Perusahaan</span>
          </div>
          <Button onClick={handleSave} disabled={saving} className="bg-orange-500 hover:bg-orange-600">
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Simpan
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 sm:p-8 lg:p-8 space-y-6">
        {/* Company Profile Card */}
        <Card className="bg-white rounded-2xl shadow-sm border border-border">
          <CardHeader>
            <CardTitle className="font-black text-slate-900">Profil Perusahaan</CardTitle>
            <CardDescription>Data perusahaan yang tersinkronisasi dengan halaman publik</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Nama Perusahaan</Label>
                <Input value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Tanggal Pendirian</Label>
                <Input value={foundedDate} onChange={(e) => setFoundedDate(e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Nomor Akta Pendirian</Label>
                <Input value={aktaNo} onChange={(e) => setAktaNo(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Nomor Akta Perubahan</Label>
                <Input value={aktaUpdate} onChange={(e) => setAktaUpdate(e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Deskripsi Singkat</Label>
              <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} />
            </div>
          </CardContent>
        </Card>

        {/* Visi & Misi Card */}
        <Card className="bg-white rounded-2xl shadow-sm border border-border">
          <CardHeader>
            <CardTitle className="font-black text-slate-900">Visi & Misi</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Visi</Label>
              <Textarea value={visi} onChange={(e) => setVisi(e.target.value)} rows={3} />
            </div>
            <div className="space-y-2">
              <Label>Misi</Label>
              <Textarea value={misi} onChange={(e) => setMisi(e.target.value)} rows={3} />
            </div>
          </CardContent>
        </Card>

        {/* Struktur Organisasi Card */}
        <Card className="bg-white rounded-2xl shadow-sm border border-border">
          <CardHeader>
            <CardTitle className="font-black text-slate-900">Struktur Organisasi</CardTitle>
            <CardDescription>Kelola anggota tim manajemen CV Modern Jaya Baru</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {executives.map((exec, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-orange-50 border border-orange-100">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm flex-shrink-0">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <Input
                      value={exec.role}
                      onChange={(e) => updateExecutive(idx, "role", e.target.value)}
                      className="text-sm font-bold text-slate-900 mb-1"
                      placeholder="Jabatan"
                    />
                    <Input
                      value={exec.name}
                      onChange={(e) => updateExecutive(idx, "name", e.target.value)}
                      className="text-xs text-slate-500"
                      placeholder="Nama"
                    />
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeExecutive(idx)}
                    className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 flex-shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="sr-only">Hapus</span>
                  </Button>
                </div>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={addExecutive}
                className="w-full border-orange-200 text-orange-600 hover:bg-orange-50"
              >
                <Plus className="w-4 h-4 mr-2" />
                Tambah Eksekutif
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminPerusahaan;