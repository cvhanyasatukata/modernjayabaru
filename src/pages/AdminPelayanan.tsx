import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Truck, ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  tag: string;
}

interface NewServiceForm {
  title: string;
  description: string;
  price: string;
  tag: string;
}

const AdminPelayanan = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [newService, setNewService] = useState<NewServiceForm>({
    title: "",
    description: "",
    price: "",
    tag: "",
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .order("created_at", { ascending: true });
      if (error) throw error;
      if (data) setServices(data);
    } catch (error) {
      console.error("Error fetching services:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      await supabase.from("services").upsert(services);
      toast({
        title: "Berhasil!",
        description: "Layanan berhasil disimpan dan tersinkronisasi dengan panel publik.",
      });
    } catch (error) {
      console.error("Error saving services:", error);
      toast({
        title: "Error",
        description: "Gagal menyimpan layanan.",
        variant: "destructive",
      });
    }
  };

  const handleAddService = async () => {
    try {
      const { data, error } = await supabase
        .from("services")
        .insert(newService)
        .select()
        .single();

      if (error) throw error;

      if (data) {
        setServices([...services, data as Service]);
        setNewService({
          title: "",
          description: "",
          price: "",
          tag: "",
        });
        toast({
          title: "Berhasil!",
          description: "Layanan baru berhasil ditambahkan dan tersinkronisasi dengan panel publik.",
        });
      }
    } catch (error) {
      console.error("Error adding service:", error);
      toast({
        title: "Error",
        description: "Gagal menambahkan layanan.",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase.from("services").delete().eq("id", id);
      if (error) throw error;
      setServices(services.filter((s) => s.id !== id));
      toast({
        title: "Dihapus",
        description: "Layanan berhasil dihapus dari panel publik.",
      });
    } catch (error) {
      console.error("Error deleting service:", error);
      toast({
        title: "Error",
        description: "Gagal menghapus layanan.",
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
            <Truck className="w-6 h-6 text-orange-500" />
            <span className="text-xl font-black text-slate-900">Kelola Pelayanan</span>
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
            <CardTitle className="font-black text-slate-900">Daftar Layanan</CardTitle>
            <CardDescription>Kelola layanan CV Modern Jaya Baru</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {services.map((service) => (
                <div key={service.id} className="p-4 rounded-lg bg-orange-50 border border-orange-100">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-bold text-slate-900">{service.title}</h4>
                      <p className="text-xs text-orange-500">{service.tag}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded">
                        {service.price}
                      </span>
                      <button
                        onClick={() => handleDelete(service.id)}
                        className="text-orange-500 hover:text-orange-600 text-sm"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 line-clamp-2">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white rounded-2xl shadow-sm border border-border">
          <CardHeader>
            <CardTitle className="font-black text-slate-900">Tambah Layanan</CardTitle>
            <CardDescription>Data akan langsung tersinkronisasi ke panel publik setelah disimpan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Judul Layanan</Label>
                <Input
                  value={newService.title}
                  onChange={(e) => setNewService({ ...newService, title: e.target.value })}
                  placeholder="Contoh: Pengecatan Interior"
                />
              </div>
              <div className="space-y-2">
                <Label>Tag / Kategori</Label>
                <Input
                  value={newService.tag}
                  onChange={(e) => setNewService({ ...newService, tag: e.target.value })}
                  placeholder="Contoh: Spesialisasi"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Deskripsi</Label>
              <Textarea
                value={newService.description}
                onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                placeholder="Deskripsi layanan..."
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label>Harga</Label>
              <Input
                value={newService.price}
                onChange={(e) => setNewService({ ...newService, price: e.target.value })}
                placeholder="Mulai dari Rp 15.000.000"
              />
            </div>
            <Button onClick={handleAddService} className="w-full bg-orange-500 hover:bg-orange-600">
              <Save className="w-4 h-4 mr-2" />
              Tambah Layanan
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminPelayanan;