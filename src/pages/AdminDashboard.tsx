import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Building2,
  Target,
  Award,
  Users,
  ShieldCheck,
  CheckCircle2,
  HardHat,
  Truck,
  Clock,
  Sparkles,
  Mail,
  MapPin,
  LogOut,
  Globe,
  ArrowRight,
  Save,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { AdminNavigation } from "@/components/layout/AdminNavigation";
import { supabase } from "@/integrations/supabase/client";

interface Executive {
  id: string;
  role: string;
  name: string;
  sort_order: number;
}

interface Philosophy {
  id: string;
  philosophy_key: string;
  philosophy_value: string;
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  // Company data state
  const [companyName, setCompanyName] = useState("CV MODERN JAYA BARU");
  const [companyFounded, setCompanyFounded] = useState("17 April 2017");
  const [companyAktaBaru, setCompanyAktaBaru] = useState("08 Juli 2026");
  const [companyStatus, setCompanyStatus] = useState("Berdiri berdasarkan Akta No. 19 pada 17 April 2017 dan diperbarui melalui Akta No. 10 pada 08 Juli 2026");

  // Executives data
  const [executives, setExecutives] = useState<Executive[]>([
    { id: "", role: "Direktur", name: "Afifuddin", sort_order: 1 },
    { id: "", role: "Wakil Direktur I", name: "Mansur, S", sort_order: 2 },
    { id: "", role: "Wakil Direktur II", name: "Wahyudi El Syanuri", sort_order: 3 },
    { id: "", role: "Wakil Direktur III", name: "Rieja Alfath Ramadhan", sort_order: 4 },
    { id: "", role: "Komanditer", name: "Bob Rotama", sort_order: 5 },
  ]);

  // Philosophy data
  const [philosophies, setPhilosophies] = useState({
    nama: {
      moden: "",
      jaya: "",
      baru: "",
    },
    tanggalan: {
      "17 April 2017": "",
      "08 Juli 2026": "",
    },
    visi: "",
    misi: ["", "", ""],
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch data from Supabase
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Fetch company profile
      const { data: profileData, error: profileError } = await supabase
        .from("company_profile")
        .select("*")
        .single();

      if (profileError && profileError.code !== "PGRST116") {
        console.error("Error fetching profile:", profileError);
      } else if (profileData) {
        setCompanyName(profileData.company_name || "CV MODERN JAYA BARU");
        setCompanyFounded(profileData.founded_date || "17 April 2017");
        setCompanyAktaBaru(profileData.akta_update || "08 Juli 2026");
        setCompanyStatus(profileData.description || "");
      }

      // Fetch executives
      const { data: executivesData, error: executivesError } = await supabase
        .from("company_executives")
        .select("*")
        .order("sort_order", { ascending: true });

      if (executivesError) {
        console.error("Error fetching executives:", executivesError);
      } else if (executivesData) {
        setExecutives(executivesData);
      }

      // Fetch philosophy
      const { data: philosophyData, error: philosophyError } = await supabase
        .from("company_philosophy")
        .select("*");

      if (philosophyError) {
        console.error("Error fetching philosophy:", philosophyError);
      } else if (philosophyData) {
        const nama = { moden: "", jaya: "", baru: "" };
        const tanggalan = { "17 April 2017": "", "08 Juli 2026": "" };
        let visi = "";
        const misi = ["", "", ""];

        philosophyData.forEach((item: Philosophy) => {
          const key = item.philosophy_key;
          if (key.startsWith("nama.")) {
            const subKey = key.split(".")[1];
            if (subKey === "moden") nama.moden = item.philosophy_value;
            if (subKey === "jaya") nama.jaya = item.philosophy_value;
            if (subKey === "baru") nama.baru = item.philosophy_value;
          } else if (key.startsWith("tanggalan.")) {
            const subKey = key.split(".")[1];
            tanggalan[subKey] = item.philosophy_value;
          } else if (key === "visi") {
            visi = item.philosophy_value;
          } else if (key.startsWith("misi.")) {
            const idx = parseInt(key.split(".")[1]) - 1;
            if (idx >= 0 && idx < 3) misi[idx] = item.philosophy_value;
          }
        });

        setPhilosophies({ nama, tanggalan, visi, misi });
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Save company profile
  const saveProfile = async () => {
    try {
      setSaving(true);
      const { error } = await supabase
        .from("company_profile")
        .upsert({
          id: "0593fede-994e-47e2-9375-1aee6010f645",
          company_name: companyName,
          founded_date: companyFounded,
          akta_no: "No. 19",
          akta_update: companyAktaBaru,
          description: companyStatus,
          visi: philosophies.visi,
          misi: philosophies.misi.join("; "),
        });

      if (error) throw error;

      toast({
        title: "Berhasil",
        description: "Data profil perusahaan berhasil disimpan.",
      });
    } catch (error) {
      console.error("Error saving profile:", error);
      toast({
        title: "Gagal",
        description: "Gagal menyimpan data profil perusahaan.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  // Save executives
  const saveExecutives = async () => {
    try {
      setSaving(true);

      // Delete existing executives
      await supabase.from("company_executives").delete().neq("id", "00000000-0000-0000-0000-000000000000");

      // Insert new executives
      const { error } = await supabase
        .from("company_executives")
        .insert(
          executives.map((exec, idx) => ({
            id: exec.id || `exec-${idx}`,
            role: exec.role,
            name: exec.name,
            sort_order: idx + 1,
          }))
        );

      if (error) throw error;

      toast({
        title: "Berhasil",
        description: "Data struktur organisasi berhasil disimpan.",
      });
    } catch (error) {
      console.error("Error saving executives:", error);
      toast({
        title: "Gagal",
        description: "Gagal menyimpan data struktur organisasi.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  // Save philosophy
  const savePhilosophy = async () => {
    try {
      setSaving(true);

      const philosophyItems = [
        { key: "nama.moden", value: philosophies.nama.moden },
        { key: "nama.jaya", value: philosophies.nama.jaya },
        { key: "nama.baru", value: philosophies.nama.baru },
        { key: "tanggalan.17 April 2017", value: philosophies.tanggalan["17 April 2017"] },
        { key: "tanggalan.08 Juli 2026", value: philosophies.tanggalan["08 Juli 2026"] },
        { key: "visi", value: philosophies.visi },
        { key: "misi.1", value: philosophies.misi[0] },
        { key: "misi.2", value: philosophies.misi[1] },
        { key: "misi.3", value: philosophies.misi[2] },
      ];

      // Upsert each philosophy item
      for (const item of philosophyItems) {
        const { error } = await supabase
          .from("company_philosophy")
          .upsert({
            philosophy_key: item.key,
            philosophy_value: item.value,
          });

        if (error) throw error;
      }

      toast({
        title: "Berhasil",
        description: "Data filosofi perusahaan berhasil disimpan.",
      });
    } catch (error) {
      console.error("Error saving philosophy:", error);
      toast({
        title: "Gagal",
        description: "Gagal menyimpan data filosofi perusahaan.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  // Save all data
  const saveAll = async () => {
    await saveProfile();
    await saveExecutives();
    await savePhilosophy();
  };

  // Update executive field
  const updateExecutive = (index: number, field: keyof Executive, value: string | number) => {
    const updated = [...executives];
    updated[index] = { ...updated[index], [field]: value };
    setExecutives(updated);
  };

  // Add new executive
  const addExecutive = () => {
    setExecutives([
      ...executives,
      { id: "", role: "", name: "", sort_order: executives.length + 1 },
    ]);
  };

  // Remove executive
  const removeExecutive = (index: number) => {
    if (executives.length <= 1) return;
    const updated = executives.filter((_, i) => i !== index);
    setExecutives(updated);
  };

  // Update philosophy field
  const updatePhilosophy = (section: string, key: string, value: string) => {
    setPhilosophies((prev) => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [key]: value,
      },
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-slate-600">Memuat data dari Supabase...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-border p-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Building2 className="w-6 h-6 text-orange-500" />
            <span className="text-xl font-black text-slate-900">Panel Admin</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={fetchData}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border-orange-200 text-orange-600 hover:bg-orange-50"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="text-sm font-medium">Refresh</span>
            </Button>
            <Button
              onClick={saveAll}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white"
            >
              <Save className="w-4 h-4" />
              <span className="text-sm font-medium">{saving ? "Menyimpan..." : "Simpan Semua"}</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <AdminNavigation />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6 sm:p-8 lg:p-8">
        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Company Profile Card */}
          <Card className="bg-white rounded-2xl shadow-sm border border-border">
            <CardHeader className="px-6 py-4 border-b border-border">
              <CardTitle className="font-black text-slate-900">Profil Perusahaan</CardTitle>
              <CardDescription className="text-slate-500 text-sm">
                Data perusahaan yang tersinkronisasi dengan halaman publik
              </CardDescription>
            </CardHeader>
            <CardContent className="px-6 py-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-slate-500">Nama Perusahaan</p>
                  <Input
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="font-bold text-slate-900"
                  />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Tanggal Pendirian</p>
                  <Input
                    value={companyFounded}
                    onChange={(e) => setCompanyFounded(e.target.value)}
                    className="font-bold text-slate-900"
                  />
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-slate-500">Akta Perubahan</p>
                <Input
                  value={companyAktaBaru}
                  onChange={(e) => setCompanyAktaBaru(e.target.value)}
                  className="font-medium text-orange-600 text-sm"
                />
              </div>

              <div>
                <p className="text-sm text-slate-500">Legalitas</p>
                <Input
                  value={companyStatus}
                  onChange={(e) => setCompanyStatus(e.target.value)}
                  className="font-medium text-orange-600 text-sm"
                />
              </div>
            </CardContent>
          </Card>

          {/* Filosofi Nama Card */}
          <Card className="bg-white rounded-2xl shadow-sm border border-border">
            <CardHeader className="px-6 py-4 border-b border-border">
              <CardTitle className="font-black text-slate-900">Filosofi Nama</CardTitle>
            </CardHeader>
            <CardContent className="px-6 py-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-slate-500 mb-1">Moden</p>
                  <Input
                    value={philosophies.nama.moden}
                    onChange={(e) => updatePhilosophy("nama", "moden", e.target.value)}
                    className="text-xs"
                  />
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Jaya</p>
                  <Input
                    value={philosophies.nama.jaya}
                    onChange={(e) => updatePhilosophy("nama", "jaya", e.target.value)}
                    className="text-xs"
                  />
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Baru</p>
                  <Input
                    value={philosophies.nama.baru}
                    onChange={(e) => updatePhilosophy("nama", "baru", e.target.value)}
                    className="text-xs"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Filosofi Penanggalan Card */}
          <Card className="bg-white rounded-2xl shadow-sm border border-border">
            <CardHeader className="px-6 py-4 border-b border-border">
              <CardTitle className="font-black text-slate-900">Filosofi Penanggalan</CardTitle>
            </CardHeader>
            <CardContent className="px-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-500">17 April 2017 (Pendirian)</p>
                  <Input
                    value={philosophies.tanggalan["17 April 2017"]}
                    onChange={(e) => updatePhilosophy("tanggalan", "17 April 2017", e.target.value)}
                    className="text-sm"
                  />
                </div>
                <div>
                  <p className="text-sm text-slate-500">08 Juli 2026 (Perubahan)</p>
                  <Input
                    value={philosophies.tanggalan["08 Juli 2026"]}
                    onChange={(e) => updatePhilosophy("tanggalan", "08 Juli 2026", e.target.value)}
                    className="text-sm"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Visi & Misi Card */}
          <Card className="bg-white rounded-2xl shadow-sm border border-border">
            <CardHeader className="px-6 py-4 border-b border-border">
              <CardTitle className="font-black text-slate-900">Visi & Misi</CardTitle>
            </CardHeader>
            <CardContent className="px-6 py-4 space-y-4">
              <div>
                <p className="text-sm text-slate-500">Visi</p>
                <Input
                  value={philosophies.visi}
                  onChange={(e) => updatePhilosophy("", "visi", e.target.value)}
                  className="font-black text-slate-900"
                />
              </div>
              <div>
                <p className="text-sm text-slate-500">Misi</p>
                {philosophies.misi.map((m, idx) => (
                  <Input
                    key={idx}
                    value={m}
                    onChange={(e) => {
                      const updated = [...philosophies.misi];
                      updated[idx] = e.target.value;
                      setPhilosophies((prev) => ({ ...prev, misi: updated }));
                    }}
                    className="text-sm mb-2"
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Struktur Organisasi Card */}
          <Card className="bg-white rounded-2xl shadow-sm border border-border">
            <CardHeader className="px-6 py-4 border-b border-border">
              <CardTitle className="font-black text-slate-900">Struktur Organisasi</CardTitle>
            </CardHeader>
            <CardContent className="px-6 py-4">
              <div className="space-y-3">
                {executives.map((exec, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-orange-50 border border-orange-100">
                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm flex-shrink-0">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <Input
                        value={exec.role}
                        onChange={(e) => updateExecutive(idx, "role", e.target.value)}
                        className="text-sm font-bold text-slate-900 mb-1"
                        placeholder="Jabatan"
                      />
                      <Input
                        value={exec.name}
                        onChange={(e) => updateExecutive(idx, "name", e.target.value)}
                        className="text-xs text-slate-500"
                        placeholder="Nama"
                      />
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeExecutive(idx)}
                      className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 flex-shrink-0"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                    </Button>
                  </div>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addExecutive}
                  className="w-full border-orange-200 text-orange-600 hover:bg-orange-50"
                >
                  + Tambah Eksekutif
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Public Panel Login Card */}
          <Card className="bg-white rounded-2xl shadow-sm border border-border hover:shadow-lg transition-all cursor-pointer group"
            onClick={() => navigate("/admin/public-login")}
          >
            <CardHeader className="px-6 py-4 border-b border-border">
              <CardTitle className="font-black text-slate-900 flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 text-white flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </div>
                Panel Publik
              </CardTitle>
              <CardDescription className="text-slate-500 text-sm">
                Login ke halaman publik yang tersinkronisasi dengan data admin
              </CardDescription>
            </CardHeader>
            <CardContent className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-slate-900">Akses Halaman Publik</p>
                  <p className="text-xs text-slate-500">Lihat tampilan publik dengan data terbaru</p>
                </div>
                <ArrowRight className="w-5 h-5 text-orange-500 group-hover:translate-x-1 transition-transform" />
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;