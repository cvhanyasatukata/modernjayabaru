import React from "react";
import { useNavigate } from "react-router-dom";
import { Users, ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";

const AdminKarir = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [jobs, setJobs] = React.useState([
    {
      id: 1,
      title: "Senior Frontend Developer",
      department: "Engineering",
      location: "Jakarta, Indonesia",
      type: "Full-time",
    },
    {
      id: 2,
      title: "Product Designer",
      department: "Design",
      location: "Remote",
      type: "Full-time",
    },
  ]);

  const handleSave = () => {
    toast({
      title: "Berhasil!",
      description: "Lowongan pekerjaan telah disimpan.",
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
            <Users className="w-6 h-6 text-orange-500" />
            <span className="text-xl font-black text-slate-900">Kelola Karir</span>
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
            <CardTitle className="font-black text-slate-900">Daftar Lowongan</CardTitle>
            <CardDescription>Kelola lowongan pekerjaan CV Modern Jaya Baru</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {jobs.map((job) => (
                <div key={job.id} className="p-4 rounded-lg bg-orange-50 border border-orange-100">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-bold text-slate-900">{job.title}</h4>
                      <p className="text-xs text-orange-500">{job.department}</p>
                    </div>
                    <span className="text-xs font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded">
                      {job.type}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500">
                    {job.location}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white rounded-2xl shadow-sm border border-border">
          <CardHeader>
            <CardTitle className="font-black text-slate-900">Nama Lowongan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Judul Pekerjaan</Label>
                <Input placeholder="Contoh: Frontend Developer" />
              </div>
              <div className="space-y-2">
                <Label>Departemen</Label>
                <Input placeholder="Contoh: Engineering" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Lokasi</Label>
                <Input placeholder="Contoh: Jakarta" />
              </div>
              <div className="space-y-2">
                <Label>Tipe</Label>
                <Input placeholder="Contoh: Full-time" />
              </div>
            </div>
            <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600">
              <Save className="w-4 h-4 mr-2" />
              Tambah Lowongan
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminKarir;