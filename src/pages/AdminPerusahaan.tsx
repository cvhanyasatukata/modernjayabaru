import React from "react";
import { useNavigate } from "react-router-dom";
import { Building2, ArrowLeft, Save, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";

const AdminPerusahaan = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [companyName, setCompanyName] = React.useState("CV MODERN JAYA BARU");
  const [foundedDate, setFoundedDate] = React.useState("17 April 2017");
  const [aktaNo, setAktaNo] = React.useState("No. 19");
  const [aktaUpdate, setAktaUpdate] = React.useState("No. 10, 08 Juli 2026");
  const [description, setDescription] = React.useState("Perusahaan bergerak di bidang kontraktor pelaksana, rekayasa sipil, serta pengadaan dengan pendekatan inovatif dan adaptif terhadap perkembangan teknologi konstruksi.");
  const [visi, setVisi] = React.useState("Menjadi perusahaan konstruksi yang modern, inovatif, dan berdaya saing unggul dengan mengedepankan efisiensi metode pelaksanaan serta mutu berkelanjutan.");
  const [misi, setMisi] = React.useState("Mengintegrasikan teknologi dan metode konstruksi terkini guna meningkatkan efisiensi serta ketepatan pengerjaan proyek.");

  const handleSave = () => {
    toast({
      title: "Berhasil!",
      description: "Data perusahaan berhasil disimpan.",
    });
  };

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