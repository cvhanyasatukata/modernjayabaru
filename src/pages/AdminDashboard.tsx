import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface CompanyProfile {
  company_name: string;
  founded_date: string;
  akta_no: string;
  akta_update: string;
  description: string;
  visi: string;
  misi: string;
}

interface Philosophy {
  philosophy_key: string;
  philosophy_value: string;
}

const AdminDashboard = () => {
  const [companyProfile, setCompanyProfile] = useState<CompanyProfile | null>(null);
    const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  // Editable fields
  const [companyName, setCompanyName] = useState("CV MODERN JAYA BARU");
  const [companyFounded, setCompanyFounded] = useState("17 April 2017");
  const [companyAktaBaru, setCompanyAktaBaru] = useState("08 Juli 2026");
  const [companyStatus, setCompanyStatus] = useState("");
  const [visi, setVisi] = useState("");
    const [misi, setMisi] = useState(["", "", ""]);
    const [philosophyMap, setPhilosophyMap] = useState<Record<string, string>>({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [profileRes, philosophyRes] = await Promise.all([
        supabase.from("company_profile").select("*").single(),
        supabase.from("company_philosophy").select("*"),
      ]);

      if (profileRes.data) {
        setCompanyProfile(profileRes.data);
        setCompanyName(profileRes.data.company_name || "CV MODERN JAYA BARU");
        setCompanyFounded(profileRes.data.founded_date || "17 April 2017");
        setCompanyAktaBaru(profileRes.data.akta_update || "08 Juli 2026");
        setCompanyStatus(profileRes.data.description || "");
      }

      if (philosophyRes.data) {
              const philosophyMap: Record<string, string> = {};
              philosophyRes.data.forEach((item: Philosophy) => {
                philosophyMap[item.philosophy_key] = item.philosophy_value;
              });
              setPhilosophyMap(philosophyMap);
      
              // Extract visi & misi
              setVisi(philosophyMap["visi"] || "");
              setMisi([
                philosophyMap["misi.1"] || "",
                philosophyMap["misi.2"] || "",
                philosophyMap["misi.3"] || "",
              ]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const saveAll = async () => {
    try {
      setSaving(true);

      // Save company profile
      const { error: profileError } = await supabase
        .from("company_profile")
        .upsert({
          company_name: companyName,
          founded_date: companyFounded,
          akta_no: "No. 19",
          akta_update: companyAktaBaru,
          description: companyStatus,
          visi,
          misi: misi.join("; "),
        });

      if (profileError) throw profileError;

      // Save philosophy
      const philosophyItems = [
              { key: "nama.moden", value: philosophyMap["nama.moden"] || "" },
              { key: "nama.jaya", value: philosophyMap["nama.jaya"] || "" },
              { key: "nama.baru", value: philosophyMap["nama.baru"] || "" },
              { key: "tanggalan.17 April 2017", value: philosophyMap["tanggalan.17 April 2017"] || "" },
              { key: "tanggalan.08 Juli 2026", value: philosophyMap["tanggalan.08 Juli 2026"] || "" },
              { key: "visi", value: visi },
              { key: "misi.1", value: misi[0] },
              { key: "misi.2", value: misi[1] },
              { key: "misi.3", value: misi[2] },
            ];

      for (const item of philosophyItems) {
        const { error } = await supabase
          .from("company_philosophy")
          .upsert({ philosophy_key: item.key, philosophy_value: item.value });
        if (error) throw error;
      }

      toast({
        title: "Berhasil!",
        description: "Data home berhasil disimpan dan tersinkronisasi dengan halaman publik.",
      });
    } catch (error) {
      console.error("Error saving data:", error);
      toast({
        title: "Gagal",
        description: "Gagal menyimpan data home.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const advantages = [
    {
      icon: Award,
      title: "Material & Cat Kualitas Premium",
      desc: "Menggunakan material bersertifikasi SNI dan produk cat resmi terpercaya anti pudar serta tahan cuaca ekstrem.",
    },
    {
      icon: HardHat,
      title: "Tenaga Ahli & Tukang Terlatih",
      desc: "Didukung mandor berpengalaman, arsitek lapangan, dan tim tukang cat profesional dengan standar pengerjaan tinggi.",
    },
    {
      icon: Clock,
      title: "Tepat Waktu & Sesuai Anggaran (RAB)",
      desc: "Perencanaan jadwal proyek (timeline) yang ketat dengan transparansi estimasi biaya tanpa biaya tersembunyi.",
    },
    {
      icon: ShieldCheck,
      title: "Garansi Pemeliharaan Pasca Proyek",
      desc: "Kami memberikan jaminan garansi perbaikan dan pemeliharaan untuk memastikan kepuasan jangka panjang Anda.",
    },
  ];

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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <div className="bg-[#0f172a] text-white border-b border-[#1e293b] p-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Building className="w-6 h-6 text-orange-500" />
            <div>
              <span className="text-xl font-black">Panel Admin</span>
              <p className="text-xs text-slate-400">Home — Sinkron dengan Halaman Publik</p>
            </div>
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

      {/* Admin Navigation */}
      <AdminNavigation />

      {/* Main Content — Same as Public Home */}
      <div className="max-w-7xl mx-auto p-6 sm:p-8 lg:p-8 space-y-12">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About CV Modern Jaya Baru Highlight */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 relative">
                <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-orange-50">
                  <img
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                    alt="Tim Konstruksi dan Pekerja Cat"
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-orange-200">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center font-black text-xl">
                        MJB
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm text-slate-900">
                          {companyProfile?.company_name || "CV MODERN JAYA BARU"}
                        </h4>
                        <p className="text-xs text-orange-600 font-semibold">
                          General Contractor & Leveransier
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 font-bold text-xs uppercase tracking-wider">
                  <Building className="w-3.5 h-3.5" /> Tentang Perusahaan
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                  Dedikasi Penuh Menghadirkan Konstruksi Kokoh & Estetika Cat Sempurna
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  <strong>{companyProfile?.company_name || "CV Modern Jaya Baru"}</strong> telah bertumbuh menjadi pilihan utama masyarakat dan korporasi untuk kebutuhan pembangunan gedung, renovasi perumahan, pengecatan arsitektural, dan pasokan material konstruksi terpercaya.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">Spesialis Cat Dinding & Waterproofing</h4>
                      <p className="text-xs text-slate-500">Hasil warna rata, rapi tanpa belepotan, serta proteksi anti bocor teruji.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">Leveransier Pasir, Semen & Material Siap Kirim</h4>
                      <p className="text-xs text-slate-500">Armada logistik siap mengirim kebutuhan material tepat ke lokasi proyek Anda.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">Perhitungan RAB Transparan</h4>
                      <p className="text-xs text-slate-500">Rancangan anggaran detail, jelas per item pekerjaan tanpa manipulasi.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Link
                    to="/perusahaan"
                    className="inline-flex items-center gap-2 bg-[#0f172a] hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition-all"
                  >
                    <span>Baca Profil Lengkap</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Why Choose Us (Keunggulan) */}
        <section className="py-20 bg-[#0f172a] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 font-bold text-xs uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" /> Keunggulan Kami
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Mengapa Memilih CV Modern Jaya Baru?
              </h2>
              <p className="text-slate-400 text-sm mt-3">
                Kualitas tanpa kompromi untuk memastikan setiap rupiah investasi bangunan Anda berharga dan bertahan lama.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {advantages.map((adv, index) => {
                const AdvIcon = adv.icon;
                return (
                  <div
                    key={index}
                    className="p-6 rounded-2xl bg-[#1e293b]/70 border border-slate-700 hover:border-orange-500/60 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center mb-4 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                      <AdvIcon className="w-6 h-6 stroke-[2]" />
                    </div>
                    <h3 className="font-bold text-base text-white mb-2">{adv.title}</h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{adv.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. CTA Section */}
        <section className="py-20 bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Siap Mewujudkan Bangunan Kokoh & Pengecatan Elegan?
            </h2>
            <p className="text-orange-100 text-base sm:text-lg max-w-2xl mx-auto font-normal">
              Hubungi tim {companyProfile?.company_name || "CV Modern Jaya Baru"} sekarang. Kami siap membantu mulai dari perhitungan estimasi biaya (RAB), pemilihan warna cat, hingga pengerjaan tuntas bergaransi.
            </p>
          </div>
        </section>

        {/* 5. Google Maps - Office Location */}
        <section id="lokasi" className="py-20 bg-white scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 border border-orange-300 text-orange-700 text-xs font-bold uppercase tracking-wider mb-4">
                <MapPin className="w-4 h-4" /> Lokasi Kantor
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                Kunjungi Kantor Kami
              </h2>
              <p className="text-slate-600 mt-3 text-sm sm:text-base">
                Jl. Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320
              </p>
            </div>

            <div className="grid lg:grid-cols-5 gap-8">
              {/* Map Info */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-orange-50 rounded-2xl p-6 border border-orange-200">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-orange-600" /> Alamat Kantor
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Jl. Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Clock className="w-4 h-4 text-orange-500 flex-shrink-0" />
                    <span>Senin - Sabtu: 08.30 - 17.30 WIB</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Mail className="w-4 h-4 text-orange-500 flex-shrink-0" />
                    <span>cv.modernjaya@gmail.com</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (navigator.geolocation) {
                      navigator.geolocation.getCurrentPosition(
                        (position) => {
                          const { latitude, longitude } = position.coords;
                          window.open(
                            `https://www.google.com/maps/dir/?api=1&destination=Jl.+Kampus+UNIDA+Nomor+16,+Gampong+Lamteumen+Timur,+Kecamatan+Jaya+Baru,+Kota+Banda+Aceh,+Aceh+23320&origin=${latitude},${longitude}`,
                            '_blank'
                          );
                        },
                        () => {
                          window.open(
                            'https://www.google.com/maps/place/Jl.+Kampus+UNIDA+Nomor+16,+Gampong+Lamteumen+Timur,+Kecamatan+Jaya+Baru,+Kota+Banda+Aceh,+Aceh+23320',
                            '_blank'
                          );
                        }
                      );
                    } else {
                      window.open(
                        'https://www.google.com/maps/place/Jl.+Kampus+UNIDA+Nomor+16,+Gampong+Lamteumen+Timur,+Kecamatan+Jaya+Baru,+Kota+Banda+Aceh,+Aceh+23320',
                        '_blank'
                      );
                    }
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all text-sm uppercase tracking-wide"
                >
                  <Navigation className="w-4 h-4" />
                  Navigasi ke Kantor
                </button>
              </div>

              {/* Google Maps Embed */}
              <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-orange-200 shadow-lg h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3974.06875821888!2d95.319042!3d5.550012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzMnMDguMCJTIDk1wrAxJzE0LjAiVw!5e0!3m2!1sid!2sid!4v1726300800000!5m2!1sid!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                  title="Lokasi Kantor CV Modern Jaya Baru"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;