import React from "react";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  // Company data - this should be synchronized with the public site
  const companyName = "CV MODERN JAYA BARU";
  const companyFounded = "17 April 2017";
  const companyAktaBaru = "08 Juli 2026";
  const companyStatus = "Berdiri berdasarkan Akta No. 19 pada 17 April 2017 dan diperbarui melalui Akta No. 10 pada 08 Juli 2026";

  // Executives data (from the prompt)
  const executives = [
    { role: "Direktur", name: "Afifuddin" },
    { role: "Wakil Direktur I", name: "Mansur, S" },
    { role: "Wakil Direktur II", name: "Wahyudi El Syanuri" },
    { role: "Wakil Direktur III", name: "Rieja Alfath Ramadhan" },
    { role: "Komanditer", name: "Bob Rotama" },
  ];

  // Company philosophy
  const philosophies = {
    nama: {
      moden: "Mengadaptasi konsep modernitas (modernity), keterbaruan metode, dan efisiensi teknologi kerja.",
      jaya: "Melambangkan kejayaan, keberhasilan, keberlanjutan usaha, dan kemakmuran bersama bagi seluruh mitra maupun pekerja.",
      baru: "Menyimbolkan semangat regenerasi, keterbukaan terhadap inovasi, kesegaran ide, dan kesiapan bertransformasi mengikuti tuntutan zaman.",
    },
    tanggalan: {
      "17 April 2017": "Angka 17 identik dengan semangat kemandirian dan keberanian mengambil inisiatif terobosan usaha di tengah dinamika industri jasa konstruksi.",
      "08 Juli 2026": "Transformasi struktur manajerial yang lebih komprehensif guna memperluas kapasitas kerja dan mengoptimalkan pembagian fungsi eksekutif.",
    },
    visi: "Menjadi perusahaan konstruksi yang modern, inovatif, dan berdaya saing unggul dengan mengedepankan efisiensi metode pelaksanaan serta mutu berkelanjutan.",
    misi: [
      "Mengintegrasikan teknologi dan metode konstruksi terkini guna meningkatkan efisiensi serta ketepatan pengerjaan proyek.",
      "Menghasilkan infrastruktur berkualitas tinggi melalui manajemen proyek yang profesional dan sistematis.",
      "Mendorong pertumbuhan organisasi yang adaptif, dinamis, dan memberikan nilai tambah bagi sektor pembangunan daerah maupun nasional.",
    ],
  };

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
              onClick={() => navigate("/admin/public-login")}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg border-orange-200 text-orange-600 hover:bg-orange-50"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">Panel Publik</span>
            </Button>
            <span className="text-sm text-slate-500 hidden lg:block">
              {new Date().toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/admin/login")}
              className="p-1.5 rounded-lg hover:bg-orange-50"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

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
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-sm text-slate-500">Nama Perusahaan</p>
                  <p className="font-bold text-slate-900">{companyName}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Tanggal Pendirian</p>
                  <p className="font-bold text-slate-900">{companyFounded}</p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-slate-500">Legalitas</p>
                <p className="font-medium text-orange-600 text-sm">
                  {companyStatus}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Akta Perubahan</p>
                <p className="font-medium text-orange-600 text-sm">
                  {companyAktaBaru}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Filosofi Nama Card */}
          <Card className="bg-white rounded-2xl shadow-sm border border-border">
            <CardHeader className="px-6 py-4 border-b border-border">
              <CardTitle className="font-black text-slate-900">Filosofi Nama</CardTitle>
            </CardHeader>
            <CardContent className="px-6 py-4">
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-400/30 flex items-center justify-center text-orange-400 mb-3">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-slate-900">Moden</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {philosophies.nama.moden}
                  </p>
                </div>
                <div>
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400 mb-3">
                    <Target className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-slate-900">Jaya</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {philosophies.nama.jaya}
                  </p>
                </div>
                <div>
                  <div className="w-10 h-10 rounded-xl bg-green-500/20 border border-green-400/30 flex items-center justify-center text-green-400 mb-3">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-slate-900">Baru</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {philosophies.nama.baru}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Filosofi Penanggalan Card */}
          <Card className="bg-white rounded-2xl shadow-sm border border-border">
            <CardHeader className="px-6 py-4 border-b border-border">
              <CardTitle className="font-black text-slate-900">Filogi Penanggalan</CardTitle>
            </CardHeader>
            <CardContent className="px-6 py-4">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-slate-500">17 April 2017 (Pendirian)</p>
                  <p className="font-medium text-orange-600 text-sm">
                    {philosophies.tanggalan["17 April 2017"]}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">08 Juli 2026 (Perubahan)</p>
                  <p className="font-medium text-orange-600 text-sm">
                    {philosophies.tanggalan["08 Juli 2026"]}
                  </p>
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
                <p className="font-black text-slate-900 leading-relaxed">
                  {philosophies.visi}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Misi</p>
                <ul className="list-disc pl-5 space-y-2 text-slate-600 text-sm">
                  {philosophies.misi.map((m, i) => (
                    <li key={i}>
                      <span className="font-medium text-orange-600">•</span> {m}
                    </li>
                  ))}
                </ul>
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
                {executives.map((exec, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-orange-50 border border-orange-100">
                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm">
                      {i + 1}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{exec.name}</p>
                      <p className="text-xs text-slate-500">{exec.role}</p>
                    </div>
                  </div>
                ))}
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