import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Hero } from "@/components/layout/Hero";
import { AdminNavigation } from "@/components/layout/AdminNavigation";
import {
  ShieldCheck,
  CheckCircle2,
  HardHat,
  ArrowRight,
  Clock,
  Sparkles,
  Award,
  RefreshCw,
  Building,
  MapPin,
  Navigation,
  Mail,
  Save,
  Plus,
  Trash2,
  Edit,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useHomeSections } from "@/hooks/useHomeSections";
import type { HomeSection, AdvantageItem, FeatureItem } from "@/types/home";

const iconOptions = [
  { label: "Building2", value: "Building2" },
  { label: "Award", value: "Award" },
  { label: "HardHat", value: "HardHat" },
  { label: "Clock", value: "Clock" },
  { label: "ShieldCheck", value: "ShieldCheck" },
  { label: "Sparkles", value: "Sparkles" },
  { label: "MapPin", value: "MapPin" },
  { label: "Phone", value: "Phone" },
  { label: "Navigation", value: "Navigation" },
  { label: "Mail", value: "Mail" },
  { label: "CheckCircle2", value: "CheckCircle2" },
  { label: "ArrowRight", value: "ArrowRight" },
];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const {
    sections,
    loading,
    error,
    getSection,
    addSection,
    updateSection,
    deleteSection,
    reorderSections,
    refetch,
  } = useHomeSections();

  const [editingSectionId, setEditingSectionId] = useState<string | null>(null);
  const [newSection, setNewSection] = useState<Omit<HomeSection, "id" | "created_at" | "updated_at">>({
    section_key: "",
    section_label: "",
    title: "",
    subtitle: "",
    description: "",
    image_url: "",
    icon: "",
    sort_order: 0,
    is_active: true,
    metadata: {},
  });
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);

  // Handle image preview for new section
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImageUrl(reader.result as string);
        setNewSection((prev) => ({ ...prev, image_url: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle adding a new section
  const handleAddSection = async () => {
    try {
      const maxOrder = sections.reduce((max, sec) => Math.max(max, sec.sort_order), 0);
      const sectionToAdd = {
        ...newSection,
        sort_order: newSection.sort_order || maxOrder + 1,
      };
      await addSection(sectionToAdd);
      toast({ title: "Berhasil", description: "Section berhasil ditambahkan" });
      setNewSection({
        section_key: "",
        section_label: "",
        title: "",
        subtitle: "",
        description: "",
        image_url: "",
        icon: "",
        sort_order: 0,
        is_active: true,
        metadata: {},
      });
      setPreviewImageUrl(null);
    } catch (err) {
      console.error("Error adding section:", err);
      toast({ title: "Gagal", description: "Gagal menambahkan section", variant: "destructive" });
    }
  };

  // Handle deleting a section
  const handleDeleteSection = async (id: string) => {
    if (!window.confirm("Yakin ingin menghapus section ini?")) return;
    try {
      await deleteSection(id);
      toast({ title: "Berhasil", description: "Section berhasil dihapus" });
    } catch (err) {
      console.error("Error deleting section:", err);
      toast({ title: "Gagal", description: "Gagal menghapus section", variant: "destructive" });
    }
  };

  // Handle saving all (refetch to ensure data is fresh)
  const handleSaveAll = async () => {
    try {
      await refetch();
      toast({ title: "Berhasil!", description: "Semua data home berhasil disimpan dan tersinkronisasi dengan halaman publik." });
    } catch (err) {
      console.error("Error refetching:", err);
      toast({ title: "Gagal", description: "Gagal menyegarkan data", variant: "destructive" });
    }
  };

  // Render section-specific form fields
  const renderSectionForm = (section: HomeSection | null) => {
    if (!section) return null;

    const isAdvantages = section.section_key === "advantages";
        const isFeatures = section.section_key === "features";
        const isLocation = section.section_key === "location";
        const isStats = section.section_key === "stats";

    return (
      <div className="space-y-6">
        {/* Basic fields */}
        <div>
          <Input
            placeholder="Section Key (unique identifier)"
            value={section.section_key}
            onChange={(e) => updateSection(section.id, { section_key: e.target.value })}
          />
        </div>

        <div>
          <Input
            placeholder="Section Label"
            value={section.section_label}
            onChange={(e) => updateSection(section.id, { section_label: e.target.value })}
          />
        </div>

        <div>
          <Input
            placeholder="Title"
            value={section.title}
            onChange={(e) => updateSection(section.id, { title: e.target.value })}
          />
        </div>

        <div>
          <Input
            placeholder="Subtitle"
            value={section.subtitle}
            onChange={(e) => updateSection(section.id, { subtitle: e.target.value })}
          />
        </div>

        <div>
          <Textarea
            placeholder="Description"
            value={section.description}
            onChange={(e) => updateSection(section.id, { description: e.target.value })}
            className="min-h-[80px]"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-700 mb-2">Icon</label>
            <Select
              onValueChange={(value) => updateSection(section.id, { icon: value as string })}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Pilih ikon" />
              </SelectTrigger>
              <SelectContent className="w-full">
                {iconOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 mb-2">Urutan (Sort Order)</label>
            <Input
              type="number"
              placeholder="0"
              value={section.sort_order.toString()}
              onChange={(e) => {
                const val = parseInt(e.target.value) || 0;
                updateSection(section.id, { sort_order: val });
              }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-slate-700">Aktif</label>
          <input
            type="checkbox"
            checked={section.is_active}
            onChange={(e) => updateSection(section.id, { is_active: e.target.checked })}
            className="h-4 w-4 text-orange-600"
          />
        </div>

        {/* Image upload */}
        <div>
          <label className="text-sm font-medium text-slate-700 mb-2">Gambar (URL)</label>
          <div className="flex gap-3">
            <Input
              placeholder="URL gambar"
              value={section.image_url}
              onChange={(e) => updateSection(section.id, { image_url: e.target.value })}
            />
            <button
              onClick={() => {
                const input = document.createElement("input");
                input.type = "file";
                input.accept = "image/*";
                input.onchange = (e) => {
                  const file = (e.target as HTMLInputElement).files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      updateSection(section.id, { image_url: reader.result as string });
                    };
                    reader.readAsDataURL(file);
                  }
                };
                input.click();
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Upload className="w-4 h-4" /> Upload
            </button>
          </div>
          {section.image_url && (
            <div className="mt-2">
              <img src={section.image_url} alt="Preview" className="max-w-xs rounded border" />
            </div>
          )}
        </div>

        {/* Special metadata editors */}
        {isAdvantages && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Keunggulan (Advantages)</h3>
            <div id="advantages-list">
              {(section.metadata.items as AdvantageItem[] || []).map((item, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg mb-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium">Item {index + 1}</h4>
                    <button
                      onClick={() => {
                        const items = [...(section.metadata.items as AdvantageItem[])];
                        items.splice(index, 1);
                        updateSection(section.id, { metadata: { ...section.metadata, items } });
                      }}
                      className="inline-flex items-center gap-1 text-sm text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="w-4 h-4" /> Hapus
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Input
                        placeholder="Icon (e.g., Award, HardHat)"
                        value={item.icon}
                        onChange={(e) => {
                          const items = [...(section.metadata.items as AdvantageItem[])];
                          items[index] = { ...items[index], icon: e.target.value };
                          updateSection(section.id, { metadata: { ...section.metadata, items } });
                        }}
                      />
                    </div>
                    <div>
                      <Input
                        placeholder="Judul"
                        value={item.title}
                        onChange={(e) => {
                          const items = [...(section.metadata.items as AdvantageItem[])];
                          items[index] = { ...items[index], title: e.target.value };
                          updateSection(section.id, { metadata: { ...section.metadata, items } });
                        }}
                      />
                    </div>
                  </div>
                  <div className="mt-2">
                    <Textarea
                      placeholder="Deskripsi"
                      value={item.desc}
                      onChange={(e) => {
                        const items = [...(section.metadata.items as AdvantageItem[])];
                        items[index] = { ...items[index], desc: e.target.value };
                        updateSection(section.id, { metadata: { ...section.metadata, items } });
                      }}
                      className="min-h-[60px]"
                    />
                  </div>
                </div>
              ))}
              <button
                onClick={() => {
                  const items = [...(section.metadata.items as AdvantageItem[]), { icon: "", title: "", desc: "" }];
                  updateSection(section.id, { metadata: { ...section.metadata, items } });
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus className="w-4 h-4" /> Tambah Item Keunggulan
              </button>
            </div>
          </div>
        )}

        {isFeatures && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Fitur Unggulan (Features)</h3>
            <div id="features-list">
              {(section.metadata.items as FeatureItem[] || []).map((item, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg mb-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium">Item {index + 1}</h4>
                    <button
                      onClick={() => {
                        const items = [...(section.metadata.items as FeatureItem[])];
                        items.splice(index, 1);
                        updateSection(section.id, { metadata: { ...section.metadata, items } });
                      }}
                      className="inline-flex items-center gap-1 text-sm text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="w-4 h-4" /> Hapus
                    </button>
                  </div>
                  <div className="space-y-3">
                    <Input
                      placeholder="Judul Fitur"
                      value={item.title}
                      onChange={(e) => {
                        const items = [...(section.metadata.items as FeatureItem[])];
                        items[index] = { ...items[index], title: e.target.value };
                        updateSection(section.id, { metadata: { ...section.metadata, items } });
                      }}
                    />
                    <Textarea
                      placeholder="Deskripsi Fitur"
                      value={item.desc}
                      onChange={(e) => {
                        const items = [...(section.metadata.items as FeatureItem[])];
                        items[index] = { ...items[index], desc: e.target.value };
                        updateSection(section.id, { metadata: { ...section.metadata, items } });
                      }}
                      className="min-h-[60px]"
                    />
                  </div>
                </div>
              ))}
              <button
                onClick={() => {
                  const items = [...(section.metadata.items as FeatureItem[]), { title: "", desc: "" }];
                  updateSection(section.id, { metadata: { ...section.metadata, items } });
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus className="w-4 h-4" /> Tambah Item Fitur
              </button>
            </div>
          </div>
        )}

        {isLocation && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Informasi Lokasi</h3>
                    <div className="space-y-4">
                      <div>
                        <Input
                          placeholder="Jam Operasional"
                          value={section.metadata.hours || ""}
                          onChange={(e) => {
                            updateSection(section.id, { metadata: { ...section.metadata, hours: e.target.value } });
                          }}
                        />
                      </div>
                      <div>
                        <Input
                          placeholder="Email"
                          value={section.metadata.email || ""}
                          onChange={(e) => {
                            updateSection(section.id, { metadata: { ...section.metadata, email: e.target.value } });
                          }}
                        />
                      </div>
                      <div>
                        <Input
                          placeholder="URL Embed Google Maps"
                          value={section.metadata.map_embed_url || ""}
                          onChange={(e) => {
                            updateSection(section.id, { metadata: { ...section.metadata, map_embed_url: e.target.value } });
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}
        
                {isStats && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Statistik</h3>
                    <div id="stats-list">
                      {(section.metadata.items as { number: string; label: string; sub: string }[] || []).map((item, index) => (
                        <div key={index} className="p-4 bg-gray-50 rounded-lg mb-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-medium">Item {index + 1}</h4>
                            <button
                              onClick={() => {
                                const items = [...(section.metadata.items as { number: string; label: string; sub: string }[])];
                                items.splice(index, 1);
                                updateSection(section.id, { metadata: { ...section.metadata, items } });
                              }}
                              className="inline-flex items-center gap-1 text-sm text-red-600 hover:text-red-800"
                            >
                              <Trash2 className="w-4 h-4" /> Hapus
                            </button>
                          </div>
                          <div className="grid grid-cols-3 gap-4">
                            <div>
                              <Input
                                placeholder="Angka (e.g., 250+)"
                                value={item.number}
                                onChange={(e) => {
                                  const items = [...(section.metadata.items as { number: string; label: string; sub: string }[])];
                                  items[index] = { ...items[index], number: e.target.value };
                                  updateSection(section.id, { metadata: { ...section.metadata, items } });
                                }}
                              />
                            </div>
                            <div>
                              <Input
                                placeholder="Label"
                                value={item.label}
                                onChange={(e) => {
                                  const items = [...(section.metadata.items as { number: string; label: string; sub: string }[])];
                                  items[index] = { ...items[index], label: e.target.value };
                                  updateSection(section.id, { metadata: { ...section.metadata, items } });
                                }}
                              />
                            </div>
                            <div>
                              <Input
                                placeholder="Sub-label"
                                value={item.sub}
                                onChange={(e) => {
                                  const items = [...(section.metadata.items as { number: string; label: string; sub: string }[])];
                                  items[index] = { ...items[index], sub: e.target.value };
                                  updateSection(section.id, { metadata: { ...section.metadata, items } });
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                      <button
                        onClick={() => {
                          const items = [...(section.metadata.items as { number: string; label: string; sub: string }[]), { number: "", label: "", sub: "" }];
                          updateSection(section.id, { metadata: { ...section.metadata, items } });
                        }}
                        className="inline-flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Plus className="w-4 h-4" /> Tambah Item Statistik
                      </button>
                    </div>
                  </div>
                )}

        {/* Action buttons */}
        <div className="mt-6 flex justify-end space-x-3">
          <Button variant="outline" onClick={() => setEditingSectionId(null)}>
            Batal
          </Button>
          <Button onClick={() => { setEditingSectionId(null); toast({ title: "Berhasil", description: "Perubahan disimpan" }); }}>
            Simpan Perubahan
          </Button>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-slate-600">Memuat data dari database...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Error: {error}</p>
          <Button variant="outline" onClick={refetch} className="mt-4">
            Coba Lagi
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <div className="bg-[#0f172a] text-white border-b border-[#1e293b] p-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Building className="w-6 h-6 text-orange-500" />
            <div>
              <span className="text-xl font-black">Panel Admin</span>
              <p className="text-xs text-slate-400">Home Section Editor</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={refetch}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border-orange-200 text-orange-600 hover:bg-orange-50"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="text-sm font-medium">Refresh</span>
            </Button>
            <Button
              onClick={handleSaveAll}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white"
            >
              <Save className="w-4 h-4" />
              <span className="text-sm font-medium">Simpan Semua</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Admin Navigation */}
      <AdminNavigation />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6 sm:p-8 lg:p-8">
        {/* Add New Section Form */}
        <Card className="mb-6">
          <CardHeader className="px-6 py-4 border-b border-border">
            <CardTitle className="font-black text-slate-900">Tambah Section Baru</CardTitle>
            <CardDescription className="text-slate-500 text-sm">
              Tambah section home baru yang akan ditampilkan di halaman publik
            </CardDescription>
          </CardHeader>
          <CardContent className="px-6 py-4">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Input
                    placeholder="Section Key (misalnya: hero, about, advantages)"
                    value={newSection.section_key}
                    onChange={(e) => setNewSection((prev) => ({ ...prev, section_key: e.target.value }))}
                  />
                </div>
                <div>
                  <Input
                    placeholder="Section Label"
                    value={newSection.section_label}
                    onChange={(e) => setNewSection((prev) => ({ ...prev, section_label: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Input
                    placeholder="Title"
                    value={newSection.title}
                    onChange={(e) => setNewSection((prev) => ({ ...prev, title: e.target.value }))}
                  />
                </div>
                <div>
                  <Input
                    placeholder="Subtitle"
                    value={newSection.subtitle}
                    onChange={(e) => setNewSection((prev) => ({ ...prev, subtitle: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <Textarea
                  placeholder="Description"
                  value={newSection.description}
                  onChange={(e) => setNewSection((prev) => ({ ...prev, description: e.target.value }))}
                  className="min-h-[80px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Select
                    onValueChange={(value) => setNewSection((prev) => ({ ...prev, icon: value as string }))}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Pilih ikon" />
                    </SelectTrigger>
                    <SelectContent className="w-full">
                      {iconOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Input
                    type="number"
                    placeholder="Urutan (Sort Order)"
                    value={newSection.sort_order.toString()}
                    onChange={(e) => {
                      const val = parseInt(e.target.value) || 0;
                      setNewSection((prev) => ({ ...prev, sort_order: val }));
                    }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-slate-700">Aktif</label>
                <input
                  type="checkbox"
                  checked={newSection.is_active}
                  onChange={(e) => setNewSection((prev) => ({ ...prev, is_active: e.target.checked }))}
                  className="h-4 w-4 text-orange-600"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700 mb-2 block">Gambar (URL)</label>
                <div className="flex gap-3">
                  <Input
                    placeholder="URL gambar"
                    value={newSection.image_url}
                    onChange={(e) => setNewSection((prev) => ({ ...prev, image_url: e.target.value }))}
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    id="home-image-upload"
                  />
                  <label
                    htmlFor="home-image-upload"
                    className="inline-flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                  >
                    <Upload className="w-4 h-4" /> Upload
                  </label>
                </div>
                {previewImageUrl && (
                  <div className="mt-2">
                    <img src={previewImageUrl} alt="Preview" className="max-w-xs rounded border" />
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={() => {
                  setNewSection({
                    section_key: "",
                    section_label: "",
                    title: "",
                    subtitle: "",
                    description: "",
                    image_url: "",
                    icon: "",
                    sort_order: 0,
                    is_active: true,
                    metadata: {},
                  });
                  setPreviewImageUrl(null);
                }}
              >
                Batal
              </Button>
              <Button onClick={handleAddSection}>
                <Plus className="w-4 h-4 mr-2" /> Tambah Section
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Sections List */}
        <div className="space-y-6">
          {sections.map((section) => (
            <Card key={section.id} className="border-border">
              <CardHeader className="px-6 py-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-orange-100 flex items-center justify-center text-orange-600 font-medium">
                    {section.sort_order}
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900">{section.section_label || section.section_key}</h3>
                    <p className="text-sm text-slate-500">Key: {section.section_key}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {section.is_active ? (
                    <span className="px-2 py-0.5 bg-green-100 text-green-800 text-xs rounded">Aktif</span>
                  ) : (
                    <span className="px-2 py-0.5 bg-red-100 text-red-800 text-xs rounded">Tidak Aktif</span>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditingSectionId(editingSectionId === section.id ? null : section.id)}
                  >
                    <Edit className="h-4 w-4 mr-1" /> {editingSectionId === section.id ? "Batal" : "Edit"}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteSection(section.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="h-4 w-4 mr-1" /> Hapus
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="px-6 py-4">
                {editingSectionId === section.id ? (
                  renderSectionForm(section)
                ) : (
                  <div className="space-y-4">
                    <p className="text-slate-600">{section.description}</p>
                    {section.section_key === "advantages" && (
                      <div>
                        <h4 className="font-semibold mb-2">Keunggulan:</h4>
                        <div className="space-y-2">
                          {(section.metadata.items as AdvantageItem[] || []).map((item, index) => (
                            <div key={index} className="pl-4">
                              <span className="font-medium">{item.title}</span>: {item.desc}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {section.section_key === "features" && (
                      <div>
                        <h4 className="font-semibold mb-2">Fitur:</h4>
                        <div className="space-y-2">
                          {(section.metadata.items as FeatureItem[] || []).map((item, index) => (
                            <div key={index} className="pl-4">
                              <span className="font-medium">{item.title}</span>: {item.desc}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {section.section_key === "location" && (
                      <div>
                        <h4 className="font-semibold mb-2">Lokasi:</h4>
                        <p className="text-sm">{section.metadata.hours || ""}</p>
                        <p className="text-sm">{section.metadata.email || ""}</p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;