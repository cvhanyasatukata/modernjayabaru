import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, ArrowLeft, Save, Upload, Pencil, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  image: string;
  description: string;
}

interface ProjectForm {
  title: string;
  category: string;
  location: string;
  year: string;
  image: string;
  description: string;
}

const AdminProyek = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [projectForm, setProjectForm] = useState<ProjectForm>({
    title: "",
    category: "",
    location: "",
    year: "",
    image: "",
    description: "",
  });
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase.from("projects").select("*").order("created_at");
      if (error) throw error;
      if (data) setProjects(data);
    } catch (error) {
      console.error("Error fetching projects:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProject = async () => {
    try {
      const { data, error } = await supabase
        .from("projects")
        .insert({
          ...projectForm,
          image: projectForm.image || "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
        })
        .select()
        .single();

      if (error) throw error;

      if (data) {
        setProjects([...projects, data as Project]);
        setProjectForm({
          title: "",
          category: "",
          location: "",
          year: "",
          image: "",
          description: "",
        });
        setPreviewImage(null);
        setEditingId(null);
        toast({
          title: "Berhasil!",
          description: "Proyek baru berhasil ditambahkan dan tersinkronisasi dengan panel publik.",
        });
      }
    } catch (error) {
      console.error("Error adding project:", error);
      toast({
        title: "Error",
        description: "Gagal menambahkan proyek.",
        variant: "destructive",
      });
    }
  };

  const handleUpdateProject = async () => {
    if (!editingId) return;
    try {
      const { data, error } = await supabase
        .from("projects")
        .update({
          ...projectForm,
          image: projectForm.image || "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
        })
        .eq("id", editingId)
        .select()
        .single();

      if (error) throw error;

      if (data) {
        setProjects(projects.map((p) => (p.id === editingId ? (data as Project) : p)));
        setProjectForm({
          title: "",
          category: "",
          location: "",
          year: "",
          image: "",
          description: "",
        });
        setPreviewImage(null);
        setEditingId(null);
        toast({
          title: "Berhasil!",
          description: "Proyek berhasil diperbarui dan tersinkronisasi dengan panel publik.",
        });
      }
    } catch (error) {
      console.error("Error updating project:", error);
      toast({
        title: "Error",
        description: "Gagal memperbarui proyek.",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase.from("projects").delete().eq("id", id);
      if (error) throw error;
      setProjects(projects.filter((p) => p.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setProjectForm({
          title: "",
          category: "",
          location: "",
          year: "",
          image: "",
          description: "",
        });
        setPreviewImage(null);
      }
      toast({
        title: "Dihapus",
        description: "Proyek berhasil dihapus dari panel publik.",
      });
    } catch (error) {
      console.error("Error deleting project:", error);
      toast({
        title: "Error",
        description: "Gagal menghapus proyek.",
        variant: "destructive",
      });
    }
  };

  const handleEditProject = (project: Project) => {
    setEditingId(project.id);
    setProjectForm({
      title: project.title,
      category: project.category,
      location: project.location,
      year: project.year,
      image: project.image,
      description: project.description,
    });
    setPreviewImage(project.image);
    // Scroll to form
    setTimeout(() => {
      document.getElementById("project-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setProjectForm({
      title: "",
      category: "",
      location: "",
      year: "",
      image: "",
      description: "",
    });
    setPreviewImage(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreviewImage(result);
        setProjectForm({ ...projectForm, image: result });
      };
      reader.readAsDataURL(file);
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
            <span className="text-xl font-black text-slate-900">Kelola Proyek</span>
          </div>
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
                <div
                  key={project.id}
                  className={`p-4 rounded-lg border transition-colors ${
                    editingId === project.id
                      ? "bg-orange-100 border-orange-300"
                      : "bg-orange-50 border-orange-100"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-bold text-slate-900">{project.title}</h4>
                      <p className="text-xs text-orange-500">{project.category}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleEditProject(project)}
                        className="text-blue-500 hover:text-blue-600 text-sm flex items-center gap-1"
                      >
                        <Pencil className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(project.id)}
                        className="text-orange-500 hover:text-orange-600 text-sm"
                      >
                        Hapus
                      </button>
                    </div>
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

        <Card
          id="project-form"
          className={`bg-white rounded-2xl shadow-sm border ${
            editingId ? "border-blue-300 ring-2 ring-blue-100" : "border-border"
          }`}
        >
          <CardHeader>
            <CardTitle className="font-black text-slate-900">
              {editingId ? "Edit Proyek" : "Tambah Proyek Baru"}
            </CardTitle>
            <CardDescription>
              {editingId
                ? "Perbarui data proyek. Perubahan akan langsung tersinkronisasi ke panel publik."
                : "Data akan langsung tersinkronisasi ke panel publik setelah disimpan"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Title Proyek</Label>
                <Input
                  value={projectForm.title}
                  onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                  placeholder="Contoh: Pengecatan Gedung Perkantoran"
                />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Input
                  value={projectForm.category}
                  onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                  placeholder="Pengecatan Eksterior / General Contractor"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Location</Label>
                <Input
                  value={projectForm.location}
                  onChange={(e) => setProjectForm({ ...projectForm, location: e.target.value })}
                  placeholder="Kawasan Komersial Pusat"
                />
              </div>
              <div className="space-y-2">
                <Label>Tahun</Label>
                <Input
                  value={projectForm.year}
                  onChange={(e) => setProjectForm({ ...projectForm, year: e.target.value })}
                  placeholder="2024"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Gambar Proyek</Label>
              <div className="flex items-center gap-3">
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="project-image-upload"
                />
                <label
                  htmlFor="project-image-upload"
                  className="inline-flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                >
                  <Upload className="w-4 h-4" /> Upload Gambar
                </label>
              </div>
              {previewImage && (
                <div className="mt-2">
                  <img src={previewImage} alt="Preview" className="max-w-xs rounded border" />
                </div>
              )}
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={projectForm.description}
                onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                placeholder="Deskripsi proyek..."
                rows={3}
              />
            </div>
            <div className="flex gap-3">
              <Button
                onClick={editingId ? handleUpdateProject : handleAddProject}
                className={`flex-1 ${
                  editingId
                    ? "bg-blue-500 hover:bg-blue-600"
                    : "bg-orange-500 hover:bg-orange-600"
                }`}
              >
                <Save className="w-4 h-4 mr-2" />
                {editingId ? "Simpan Perubahan" : "Tambah Proyek"}
              </Button>
              {editingId && (
                <Button
                  onClick={handleCancelEdit}
                  variant="outline"
                  className="border-slate-300 text-slate-600 hover:bg-slate-100"
                >
                  <X className="w-4 h-4 mr-2" />
                  Batal
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminProyek;
