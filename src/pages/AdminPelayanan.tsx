import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Truck, ArrowLeft, Save, Edit2, X, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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

const servicePresets: Record<
  string,
  { title: string; description: string; price: string; tag: string }
> = {
  "Kontraktor Gedung": {
    title: "Kontraktor Gedung",
    description:
      "Jasa kontraktor pembangunan gedung dengan standar kualitas tinggi, tepat waktu, dan sesuai spesifikasi yang diinginkan.",
    price: "Hubungi Kami",
    tag: "Layanan Utama",
  },
  "Rancang & Bangun": {
    title: "Rancang & Bangun",
    description:
      "Layanan desain dan konstruksi menyeluruh dari tahap perencanaan, desain arsitektur, hingga pembangunan fisik.",
    price: "Hubungi Kami",
    tag: "Layanan Utama",
  },
  "Pekerjaan Sipil": {
    title: "Pekerjaan Sipil",
    description:
      "Pengerjaan proyek sipil meliputi jalan, jembatan, drainase, dan infrastruktur publik lainnya dengan kualitas profesional.",
    price: "Hubungi Kami",
    tag: "Layanan Utama",
  },
  "Program Magang": {
    title: "Program Magang",
    description:
      "Program magang kerja untuk mahasiswa dan pelajar yang ingin belajar langsung di bidang konstruksi dan kontraktor.",
    price: "Hubungi Kami",
    tag: "Layanan Utama",
  },
};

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
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<NewServiceForm>({
    title: "",
    description: "",
    price: "",
    tag: "",
  });
  const [selectedServiceType, setSelectedServiceType] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const addFormRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
      fetchServices();
    }, []);
  
    // Auto-fill newService when service type is selected (except "Lainnya")
    useEffect(() => {
      if (selectedServiceType && selectedServiceType !== "Lainnya") {
        const preset = servicePresets[selectedServiceType];
        if (preset) {
          setNewService(preset);
        }
      } else if (selectedServiceType === "Lainnya") {
        setNewService({ title: "", description: "", price: "", tag: "" });
      }
    }, [selectedServiceType]);
  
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
  
    // Real-time subscription for services
    useEffect(() => {
      const channel = supabase
        .channel("services-realtime-admin")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "services" },
          (payload) => {
            const newService = payload.new as Service;
            if (payload.eventType === "DELETE") {
              setServices((current) => current.filter((s) => s.id !== newService.id));
            } else if (payload.eventType === "INSERT") {
              setServices((current) => [...current, newService]);
            } else {
              setServices((current) =>
                current.map((s) => (s.id === newService.id ? newService : s))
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
      setSaving(true);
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
    } finally {
      setSaving(false);
    }
  };

  const handleAddService = async () => {
    if (!newService.title.trim()) {
      toast({
        title: "Validasi gagal",
        description: "Judul layanan wajib diisi.",
        variant: "destructive",
      });
      return;
    }
    try {
      const { data, error } = await supabase
        .from("services")
        .insert(newService)
        .select()
        .single();

      if (error) throw error;

      if (data) {
        setServices([...services, data as Service]);
        setNewService({ title: "", description: "", price: "", tag: "" });
        setSelectedServiceType(null);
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
      if (editingId === id) setEditingId(null);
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

  const startEdit = (service: Service) => {
    setEditingId(service.id);
    setEditForm({
      title: service.title,
      description: service.description,
      price: service.price,
      tag: service.tag,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({ title: "", description: "", price: "", tag: "" });
  };

  const handleUpdateService = async (id: string) => {
    if (!editForm.title.trim()) {
      toast({
        title: "Validasi gagal",
        description: "Judul layanan wajib diisi.",
        variant: "destructive",
      });
      return;
    }
    try {
      const { error } = await supabase
        .from("services")
        .update(editForm)
        .eq("id", id);
      if (error) throw error;

      setServices(
        services.map((s) =>
          s.id === id
            ? {
                ...s,
                title: editForm.title,
                description: editForm.description,
                price: editForm.price,
                tag: editForm.tag,
              }
            : s
          )
      );
      setEditingId(null);
      toast({
        title: "Berhasil!",
        description: "Layanan berhasil diperbarui dan tersinkronisasi dengan panel publik.",
      });
    } catch (error) {
      console.error("Error updating service:", error);
      toast({
        title: "Error",
        description: "Gagal memperbarui layanan.",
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
          <Button onClick={handleSave} disabled={saving} className="bg-orange-500 hover:bg-orange-600">
            <Save className="w-4 h-4 mr-2" />
            {saving ? "Menyimpan..." : "Simpan Semua"}
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 sm:p-8 lg:p-8 space-y-6">
        <Card className="bg-white rounded-2xl shadow-sm border border-border">
          <CardHeader>
            <CardTitle className="font-black text-slate-900">Daftar Layanan</CardTitle>
            <CardDescription>
              Kelola layanan CV Modern Jaya Baru — perubahan langsung tersinkron ke panel publik
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <h3 className="text-lg font-bold text-slate-900">Semua Layanan</h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    addFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="text-orange-600 border-orange-200 hover:bg-orange-50 hover:text-orange-700"
                >
                  <Plus className="w-4 h-4 mr-1.5" />
                  Tambah Layanan
                </Button>
              </div>

              {services.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  <p>Belum ada layanan terdaftar</p>
                </div>
              ) : null}

              {services.map((service) => (
                <div key={service.id} className="p-4 rounded-lg bg-orange-50 border border-orange-100">
                  {editingId === service.id ? (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <Label className="text-xs font-semibold">Judul Layanan</Label>
                          <Input
                            value={editForm.title}
                            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                            placeholder="Contoh: Pengecatan Interior"
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs font-semibold">Tag / Kategori</Label>
                          <Input
                            value={editForm.tag}
                            onChange={(e) => setEditForm({ ...editForm, tag: e.target.value })}
                            placeholder="Contoh: Spesialisasi"
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs font-semibold">Deskripsi</Label>
                        <Textarea
                          value={editForm.description}
                          onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                          placeholder="Deskripsi layanan..."
                          rows={2}
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <Label className="text-xs font-semibold">Harga</Label>
                          <Input
                            value={editForm.price}
                            onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                            placeholder="Mulai dari Rp 15.000.000"
                          />
                        </div>
                        <div className="flex items-end gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleUpdateService(service.id)}
                            className="bg-orange-500 hover:bg-orange-600"
                          >
                            <Save className="w-4 h-4 mr-1" />
                            Simpan
                          </Button>
                          <Button size="sm" variant="outline" onClick={cancelEdit}>
                            <X className="w-4 h-4 mr-1" />
                            Batal
                          </Button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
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
                            onClick={() => startEdit(service)}
                            className="text-orange-500 hover:text-orange-600 text-sm flex items-center gap-1"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(service.id)}
                            className="text-red-500 hover:text-red-600 text-sm"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-slate-500 line-clamp-2">
                        {service.description}
                      </p>
                    </>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div ref={addFormRef}>
          <Card className="bg-white rounded-2xl shadow-sm border border-border">
            <CardHeader>
              <CardTitle className="font-black text-slate-900">Tambah Layanan</CardTitle>
              <CardDescription>
                Data akan langsung tersinkronisasi ke panel publik setelah disimpan
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Jenis Layanan</Label>
                <Select
                  value={selectedServiceType ?? ""}
                  onValueChange={setSelectedServiceType}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Pilih jenis layanan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Kontraktor Gedung">Kontraktor Gedung</SelectItem>
                    <SelectItem value="Rancang & Bangun">Rancang & Bangun</SelectItem>
                    <SelectItem value="Pekerjaan Sipil">Pekerjaan Sipil</SelectItem>
                    <SelectItem value="Program Magang">Program Magang</SelectItem>
                    <SelectItem value="Lainnya">Lainnya</SelectItem>
                  </SelectContent>
                </Select>
              </div>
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
    </div>
  );
};

export default AdminPelayanan;