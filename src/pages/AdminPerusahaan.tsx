import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, ArrowLeft, Save } from "lucide-react";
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

const AdminPerusahaan = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [companyName, setCompanyName] = useState("");
  const [foundedDate, setFoundedDate] = useState("");
  const [aktaNo, setAktaNo] = useState("");
  const [aktaUpdate, setAktaUpdate] = useState("");
  const [description, setDescription] = useState("");
  const [visi, setVisi] = useState("");
  const [misi, setMisi] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompanyProfile();
  }, []);

  const fetchCompanyProfile = async () => {
    try {
      const { data } = await supabase.from("company_profile").select("*").single();
      if (data) {
        setCompanyName(data.company_name);
        setFoundedDate(data.founded_date);
        setAktaNo(data.akta_no);
        setAktaUpdate(data.akta_update);
        setDescription(data.description);
        setVisi(data.visi);
        setMisi(data.misi);
      }
    } catch (error) {
      console.error("Error fetching company profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const { data: existing } = await supabase.from("company_profile").select("id").single();
      
      if (existing) {
        await supabase.from("company_profile").update({
          company_name: companyName,
          founded_date: foundedDate,
          akta_no: aktaNo,
          akta_update: aktaUpdate,
          description: description,
          visi: visi,
          misi: misi,
          updated_at: new Date().toISOString(),
        }).eq("id", existing.id);
      } else {
        await supabase.from("company_profile").insert({
          company_name: companyName,
          founded_date: foundedDate,
          akta_no: aktaNo,
          akta_update: aktaUpdate,
          description: description,
          visi: visi,
          misi: misi,
        });
      }

      toast({
        title: "Berhasil!",
        description: "Data perusahaan berhasil disimpan.",
      });
    } catch (error) {
      console.error("Error saving company profile:", error);
      toast({
        title: "Error",
        description: "Gagal menyimpan data perusahaan.",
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
            <Building2 className="w-6 h-6 text-orange-500" />
            <span className="text-xl font-black text-slate-900">Kelola Perusahaan</span>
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
            <CardTitle className="font-black text-slate-900">Informasi Dasar</CardTitle>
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
      </div>
    </div>
  );
};

export default AdminPerusahaan;