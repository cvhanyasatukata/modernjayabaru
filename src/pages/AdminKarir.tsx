import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users, ArrowLeft, Save, Plus, Edit, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  created_at: string;
  updated_at: string;
}

const jobTypes = ["Full-time", "Part-time", "Contract", "Internship", "Freelance"];

const AdminKarir = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [jobs, setJobs] = React.useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    department: "",
    location: "",
    type: "Full-time",
  });

  // Fetch jobs from Supabase
  const fetchJobs = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setJobs(data || []);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      toast({
        title: "Gagal",
        description: "Gagal memuat data lowongan.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchJobs();
  }, []);

  // Handle form input changes
  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Start editing a job
  const startEdit = (job: Job) => {
    setEditingId(job.id);
    setFormData({
      title: job.title,
      department: job.department,
      location: job.location,
      type: job.type,
    });
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setFormData({ title: "", department: "", location: "", type: "Full-time" });
  };

  // Save job (create or update)
  const handleSave = async () => {
    if (!formData.title || !formData.department || !formData.location) {
      toast({
        title: "Validasi Gagal",
        description: "Semua field wajib diisi.",
        variant: "destructive",
      });
      return;
    }

    try {
      setSaving(true);

      if (editingId) {
        // Update existing job
        const { error } = await supabase
          .from("jobs")
          .update({
            title: formData.title,
            department: formData.department,
            location: formData.location,
            type: formData.type,
            updated_at: new Date().toISOString(),
          })
          .eq("id", editingId);

        if (error) throw error;

        toast({
          title: "Berhasil",
          description: "Lowongan pekerjaan berhasil diperbarui.",
        });
      } else {
        // Create new job
        const { error } = await supabase.from("jobs").insert({
          title: formData.title,
          department: formData.department,
          location: formData.location,
          type: formData.type,
        });

        if (error) throw error;

        toast({
          title: "Berhasil",
          description: "Lowongan pekerjaan baru ditambahkan.",
        });
      }

      cancelEdit();
      fetchJobs();
    } catch (error) {
      console.error("Error saving job:", error);
      toast({
        title: "Gagal",
        description: "Gagal menyimpan lowongan pekerjaan.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  // Delete job
  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus lowongan ini?")) return;

    try {
      const { error } = await supabase.from("jobs").delete().eq("id", id);
      if (error) throw error;

      toast({
        title: "Berhasil",
        description: "Lowongan pekerjaan dihapus.",
      });
      fetchJobs();
    } catch (error) {
      console.error("Error deleting job:", error);
      toast({
        title: "Gagal",
        description: "Gagal menghapus lowongan pekerjaan.",
        variant: "destructive",
      });
    }
  };

  // Reset form for new job
  const handleNewJob = () => {
    setEditingId(null);
    setFormData({ title: "", department: "", location: "", type: "Full-time" });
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
          <Button onClick={handleNewJob} className="bg-orange-500 hover:bg-orange-600">
            <Plus className="w-4 h-4 mr-2" />
            Tambah Lowongan
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 sm:p-8 lg:p-8 space-y-6">
        {/* Form Card */}
        <Card className="bg-white rounded-2xl shadow-sm border border-border">
          <CardHeader>
            <CardTitle className="font-black text-slate-900">
              {editingId ? "Edit Lowongan" : "Tambah Lowongan Baru"}
            </CardTitle>
            <CardDescription>Isi form di bawah untuk {editingId ? "memperbarui" : "menambahkan"} lowongan pekerjaan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Judul Pekerjaan</Label>
                <Input
                  placeholder="Contoh: Project Manager"
                  value={formData.title}
                  onChange={(e) => handleChange("title", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Departemen</Label>
                <Input
                  placeholder="Contoh: Manajemen Proyek"
                  value={formData.department}
                  onChange={(e) => handleChange("department", e.target.value)}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Lokasi</Label>
                <Input
                  placeholder="Contoh: Jakarta, Indonesia"
                  value={formData.location}
                  onChange={(e) => handleChange("location", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Tipe Pekerjaan</Label>
                <Select value={formData.type} onValueChange={(value) => handleChange("type", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih tipe" />
                  </SelectTrigger>
                  <SelectContent>
                    {jobTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <Button
                onClick={handleSave}
                disabled={saving}
                className="bg-orange-500 hover:bg-orange-600 flex-1"
              >
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Menyimpan...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    {editingId ? "Perbarui" : "Simpan"} Lowongan
                  </>
                )}
              </Button>
              {editingId && (
                <Button variant="outline" onClick={cancelEdit} className="flex-1">
                  Batal
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Jobs List Card */}
        <Card className="bg-white rounded-2xl shadow-sm border border-border">
          <CardHeader>
            <CardTitle className="font-black text-slate-900">Daftar Lowongan</CardTitle>
            <CardDescription>Kelola lowongan pekerjaan CV Modern Jaya Baru (tersinkronisasi dengan halaman publik)</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
                <span className="ml-3 text-slate-600">Memuat data...</span>
              </div>
            ) : jobs.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                Belum ada lowongan pekerjaan. Klik "Tambah Lowongan" untuk memulai.
              </div>
            ) : (
              <div className="space-y-3">
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    className={`p-4 rounded-lg border transition-all ${
                      editingId === job.id
                        ? "bg-orange-50 border-orange-200 ring-2 ring-orange-200"
                        : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h4 className="font-bold text-slate-900 truncate">{job.title}</h4>
                          <span className="text-xs font-medium text-orange-600 bg-orange-100 px-2 py-1 rounded whitespace-nowrap">
                            {job.type}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-500 flex-wrap">
                          <span className="flex items-center gap-1">
                            <Users className="w-3.5 h-3.5" />
                            {job.department}
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="w-3.5 h-3.5" />
                            {job.location}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {editingId === job.id ? (
                          <>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={handleSave}
                              disabled={saving}
                              className="bg-orange-500 hover:bg-orange-600 text-white border-orange-500"
                            >
                              <Save className="w-3.5 h-3.5 mr-1" />
                              Simpan
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={cancelEdit}
                              className="text-slate-500 hover:text-red-500"
                            >
                              <span className="sr-only">Batal</span>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </Button>
                          </>
                        ) : (
                          <>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => startEdit(job)}
                              className="text-slate-500 hover:text-orange-500"
                            >
                              <Edit className="w-4 h-4" />
                              <span className="sr-only">Edit</span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(job.id)}
                              className="text-slate-500 hover:text-red-500"
                            >
                              <Trash2 className="w-4 h-4" />
                              <span className="sr-only">Hapus</span>
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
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

export default AdminKarir;