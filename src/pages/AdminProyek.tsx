import React from "react";
import { useNavigate } from "react-router-dom";
import { Building2, Folder, ArrowLeft, Save, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";

const AdminProyek = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  // Sample projects data
  const [projects, setProjects] = React.useState([
    {
      id: 1,
      title: "Pengecatan & Finishing Fasad Gedung Perkantoran",
      category: "Pengecatan Eksterior",
      location: "Kawasan Komersial Pusat",
      year: "2024",
      image: "https://images.unsplash.com/photo-1541888946425-d0fbb186156f?w=800&q=80",
      description: "Pengecatan dinding interior, eksterior tahan cuaca, cat lantai epoxy, motif dekoratif, serta waterproofing berkualitas tinggi.",
    },
    {
      id: 2,
      title: "Pembangunan Rumah Tinggal Mewah 2 Lantai",
      category: "General Contractor",
      location: "Residental Estate",
      year: "2024",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      description: "Konstruksi menyeluruh untuk rumah tinggal, ruko, perkantoran, dan fasilitas umum dengan struktur kokoh bersertifikasi.",
    },
  ]);

  const handleSave = () => {
    toast({
      title: "Berhasil!",
      description: "Proyek berhasil disimpan.",
    });
  };

  const handleDelete = (id: number) => {
    setProjects(projects.filter((p) => p.id !== id));
    toast({
      title: "Dihapus",
      description: "Proyek berhasil dihapus.",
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
            <span className="text-xl font-black text-slate-900">Kelola Proyek</span>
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
            <CardTitle className="font-black text-slate-900">Daftar Proyek</CardTitle>
            <CardDescription>Kelola portofolio proyek CV Modern Jaya Baru</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {projects.map((project) => (
                <div key={project.id} className="p-4 rounded-lg bg-orange-50 border border-orange-100">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-bold text-slate-900">{project.title}</h4>
                      <p className="text-xs text-orange-500">{project.category}</p>
                    </div>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="text-orange-500 hover:text-orange-600 text-sm"
                    >
                      Hapus
                    </button>
                  </div>
                  <p className="text-sm text-slate-500 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                    <span>{project.location}</span>
                    <span>{project.year}</span>
                  </div>
                </div>
              ))}
              <div className="pt-4 border-t border-border">
                <p className="text-xs text-slate-500">Total Proyek: {projects.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white rounded-2xl shadow-sm border border-border">
          <CardHeader>
            <CardTitle className="font-black text-slate-900">Tambah Proyek Baru</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Title Proyek</Label>
                <Input placeholder="Contoh: Pengecatan Gedung Perkantoran" />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Input placeholder="Pengecatan Eksterior / General Contractor" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Location</Label>
                <Input placeholder="Kawasan Komersial Pusat" />
              </div>
              <div className="space-y-2">
                <Label>Tahun</Label>
                <Input placeholder="2024" />
              </div>
            </div>
            <div>
              <Label>Description</Label>
              <Textarea placeholder="Deskripsi proyek..." rows={3} />
            </div>
            <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600">
              <Save className="w-4 h-4 mr-2" />
              Tambah Proyek
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminProyek;