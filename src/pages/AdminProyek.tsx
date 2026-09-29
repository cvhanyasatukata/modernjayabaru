import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, ArrowLeft, Save, Upload } from "lucide-react";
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

interface NewProjectForm {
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
    const [newProject, setNewProject] = useState<NewProjectForm>({
      title: "",
      category: "",
      location: "",
      year: "",
      image: "",
      description: "",
    });
    const [previewImage, setPreviewImage] = useState<string | null>(null);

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
  
    // Real-time subscription for projects
    useEffect(() => {
      const channel = supabase
        .channel("projects-realtime-admin")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "projects" },
          (payload) => {
            const newProject = payload.new as Project;
            if (payload.eventType === "DELETE") {
              setProjects((current) => current.filter((p) => p.id !== newProject.id));
            } else if (payload.eventType === "INSERT") {
              setProjects((current) => [newProject, ...current]);
            } else {
              setProjects((current) =>
                current.map((p) => (p.id === newProject.id ? newProject : p))
              );
            }
          }
        )
        .subscribe();
  
      return () => {
        supabase.removeChannel(channel);
      };
    }, []);

  const handleSave = async () => {
    try {
      await supabase.from("projects").upsert(projects);
      toast({
        title: "Berhasil!",
        description: "Proyek berhasil disimpan dan tersinkronisasi dengan panel publik.",
      });
    } catch (error) {
      console.error("Error saving projects:", error);
      toast({
        title: "Error",
        description: "Gagal menyimpan proyek.",
        variant: "destructive",
      });
    }
  };

  const handleAddProject = async () => {
      try {
        const { data, error } = await supabase
          .from("projects")
          .insert({
            ...newProject,
            image: newProject.image || "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
          })
          .select()
          .single();
  
        if (error) throw error;
  
        if (data) {
          setProjects([...projects, data as Project]);
          setNewProject({
            title: "",
            category: "",
            location: "",
            year: "",
            image: "",
            description: "",
          });
          setPreviewImage(null);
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

  const handleDelete = async (id: string) => {
      try {
        const { error } = await supabase.from("projects").delete().eq("id", id);
        if (error) throw error;
        setProjects(projects.filter((p) => p.id !== id));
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
  
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result as string;
          setPreviewImage(result);
          setNewProject({ ...newProject, image: result });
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
            <CardDescription>Data akan langsung tersinkronisasi ke panel publik setelah disimpan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Title Proyek</Label>
                <Input
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  placeholder="Contoh: Pengecatan Gedung Perkantoran"
                />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Input
                  value={newProject.category}
                  onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                  placeholder="Pengecatan Eksterior / General Contractor"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Location</Label>
                <Input
                  value={newProject.location}
                  onChange={(e) => setNewProject({ ...newProject, location: e.target.value })}
                  placeholder="Kawasan Komersial Pusat"
                />
              </div>
              <div className="space-y-2">
                <Label>Tahun</Label>
                <Input
                  value={newProject.year}
                  onChange={(e) => setNewProject({ ...newProject, year: e.target.value })}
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
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                placeholder="Deskripsi proyek..."
                rows={3}
              />
            </div>
            <Button onClick={handleAddProject} className="w-full bg-orange-500 hover:bg-orange-600">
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
