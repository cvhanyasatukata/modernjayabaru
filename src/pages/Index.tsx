import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Hero } from "@/components/layout/Hero";
import { Layout } from "@/components/layout/Layout";
import {
  Paintbrush,
  Building,
  Home,
  Truck,
  ShieldCheck,
  CheckCircle2,
  HardHat,
  ArrowRight,
  Clock,
  Sparkles,
  Phone,
  Ruler,
  Layers,
  Wrench,
  Award,
  RefreshCw,
} from "lucide-react";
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

const Index = () => {
  const [companyProfile, setCompanyProfile] = useState<CompanyProfile | null>(null);
  const [philosophies, setPhilosophies] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [profileRes, philosophyRes] = await Promise.all([
        supabase.from("company_profile").select("*").single(),
        supabase.from("company_philosophy").select("*"),
      ]);

      if (profileRes.data) setCompanyProfile(profileRes.data);
      if (philosophyRes.data) {
        const philosophyMap: Record<string, string> = {};
        philosophyRes.data.forEach((item: Philosophy) => {
          philosophyMap[item.philosophy_key] = item.philosophy_value;
        });
        setPhilosophies(philosophyMap);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { number: "250+", label: "Proyek Selesai", sub: "Hunian, Ruko & Gedung" },
    { number: "100%", label: "Kualitas Bergaransi", sub: "Material & Finishing Prima" },
    { number: "12+", label: "Tahun Berpengalaman", sub: "Sejak 2012 Melayani Klien" },
    { number: "99%", label: "Kepuasan Klien", sub: "Rekomendasi & Repeat Order" },
  ];

  const mainServices = [
    {
      icon: Paintbrush,
      title: "Pengecatan Modern & Premium",
      desc: "Pengecatan dinding interior, eksterior tahan cuaca, cat lantai epoxy, motif dekoratif, serta waterproofing berkualitas tinggi.",
      tag: "Spesialisasi Kami",
      badgeColor: "bg-orange-100 text-orange-700",
    },
    {
      icon: Building,
      title: "General Contractor Bangunan",
      desc: "Konstruksi menyeluruh untuk rumah tinggal, ruko, perkantoran, dan fasilitas umum dengan struktur kokoh bersertifikasi.",
      tag: "Konstruksi Total",
      badgeColor: "bg-amber-100 text-amber-700",
    },
    {
      icon: Home,
      title: "Renovasi Total & Parsial",
      desc: "Peremajaan bangunan, perbaikan atap bocor, tata ulang denah ruang, upgrade fasad minimalis modern, hingga instalasi MEP.",
      tag: "Renovasi Cepat",
      badgeColor: "bg-red-100 text-red-700",
    },
    {
      icon: Truck,
      title: "Leveransier Material Konstruksi",
      desc: "Pengadaan dan distribusi material pasir, semen, bata ringan, cat pabrikan, baja ringan, hingga sewa alat pendukung proyek.",
      tag: "Supplier Terpercaya",
      badgeColor: "bg-orange-100 text-orange-700",
    },
  ];

  const featuredProjects = [
    {
      title: "Pengecatan & Finishing Fasad Gedung Perkantoran",
      category: "Pengecatan Eksterior",
      location: "Kawasan Komersial Pusat",
      image: "https://images.unsplash.com/photo-1541888946425-d0fbb186156f?w=800&q=80",
      year: "2024",
    },
    {
      title: "Pembangunan Rumah Tinggal Mewah 2 Lantai",
      category: "General Contractor",
      location: "Residental Estate",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      year: "2024",
    },
    {
      title: "Renovasi & Redesain Fasad Ruko Modern",
      category: "Renovasi Komersial",
      location: "Pusat Niaga Bisnis",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80",
      year: "2023",
    },
  ];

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

  return (
    <Layout>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Stats Bar */}
      <section className="py-12 bg-[#0f172a] text-white border-y border-[#1e293b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#1e293b]/60 border border-slate-700/60 hover:border-orange-500/50 transition-all group"
              >
                <div className="text-3xl sm:text-4xl font-black text-transparent bg-gradient-to-r from-orange-400 via-amber-400 to-red-400 bg-clip-text mb-1 group-hover:scale-105 transition-transform">
                  {stat.number}
                </div>
                <div className="text-sm font-bold text-white uppercase tracking-wider mb-0.5">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-400">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Core Services Grid */}
      <section className="py-20 bg-orange-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 font-bold text-xs uppercase tracking-wider mb-3">
              <Wrench className="w-3.5 h-3.5" /> Pelayanan Kami
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Solusi Konstruksi, Pengecatan & Leveransier Menyeluruh
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              Dari tahap perancangan denah, pondasi, hingga sentuhan akhir pengecatan dekoratif, kami menangani proyek Anda dengan profesionalisme tertinggi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mainServices.map((service, index) => {
              const ServiceIcon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 border border-orange-100 shadow-sm hover:shadow-xl hover:border-orange-300 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                        <ServiceIcon className="w-6 h-6 stroke-[2]" />
                      </div>
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${service.badgeColor}`}>
                        {service.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                      {service.desc}
                    </p>
                  </div>
                  <Link
                    to="/pelayanan"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700 uppercase tracking-wider pt-2 border-t border-slate-100"
                  >
                    <span>Selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. About CV Modern Jaya Baru Highlight */}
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
                      HK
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

      {/* 5. Legalitas & Pengurus */}
                    <section className="py-24 bg-white">
                      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-12 gap-12 items-center">
                          <div className="lg:col-span-6">
                            <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-orange-50 bg-white">
                              <div className="border-b border-orange-100/60 bg-orange-50/30 text-orange-700 text-xs font-bold uppercase tracking-wider py-3">
                                <span className="mr-3">LEGALITAS</span>
                                <span>Akta No. 19, 17 April 2017 & Akta No. 10, 08 Juli 2026</span>
                              </div>
                              <div className="p-6">
                                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-4">Susunan Pengurus</h2>
                                <div className="space-y-4 text-slate-600 leading-relaxed">
                                  <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                                      <CheckCircle2 className="w-4 h-4" />
                                    </div>
                                    <div>
                                      <h4 className="font-bold text-sm text-slate-900">Direktur (Afifuddin)</h4>
                                      <p className="text-xs text-slate-500">Pimpin perusahaan dengan visi strategis</p>
                                    </div>
                                  </div>
                                  <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                                      <CheckCircle2 className="w-4 h-4" />
                                    </div>
                                    <div>
                                      <h4 className="font-bold text-sm text-slate-900">Wakil Direktur I (Mansur, S)</h4>
                                      <p className="text-xs text-slate-500">Pengawasan operasional & keuangan</p>
                                    </div>
                                  </div>
                                  <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                                      <CheckCircle2 className="w-4 h-4" />
                                    </div>
                                    <div>
                                      <h4 className="font-bold text-sm text-slate-900">Wakil Direktur II (Wahyudi El Syanuri)</h4>
                                      <p className="text-xs text-slate-500">Pengembangan bisnis & mitra</p>
                                    </div>
                                  </div>
                                  <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                                      <CheckCircle2 className="w-4 h-4" />
                                    </div>
                                    <div>
                                      <h4 className="font-bold text-sm text-slate-900">Wakil Direktur III (Rieja Alfath Ramadhan)</h4>
                                      <p className="text-xs text-slate-500">Inovasi & teknologi</p>
                                    </div>
                                  </div>
                                  <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                                      <CheckCircle2 className="w-4 h-4" />
                                    </div>
                                    <div>
                                      <h4 className="font-bold text-sm text-slate-900">Komanditer (Bob Rotama)</h4>
                                      <p className="text-xs text-slate-500">Kreativitas & strategi</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
              
                          <div className="lg:col-span-6 relative">
                            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-orange-50">
                              <img
                                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                                alt="Tim Pengurus CV Modern Jaya Baru"
                                className="w-full h-96 object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-orange-200">
                                <div className="flex items-center gap-3">
                                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center font-black text-xl">
                                    HK
                                  </div>
                                  <div>
                                    <h4 className="font-extrabold text-sm text-slate-900">
                                      CV MODERN JAYA BARU
                                    </h4>
                                    <p className="text-xs text-orange-600 font-semibold">
                                      General Contractor & Leveransier
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>
              
                    {/* 6. Filosofi Nama & Penanggalan */}
                    <section className="py-24 bg-[#f8fafc]">
                      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-12 gap-12 items-center">
                          <div className="lg:col-span-6">
                            <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-orange-50 bg-white">
                              <div className="border-b border-orange-100/60 bg-orange-50/30 text-orange-700 text-xs font-bold uppercase tracking-wider py-3">
                                <span className="mr-3">FILOSOFI</span>
                                <span>Nama & Penanggalan CV Modern Jaya Baru</span>
                              </div>
                              <div className="p-6">
                                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-6">Filosofi Nama</h2>
                                <div className="space-y-4">
                                  <div className="flex items-center gap-3 pb-4 border-b border-slate-200/50 mb-4">
                                    <div className="w-8 h-8 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-500 text-sm font-bold">
                                      MODEN
                                    </div>
                                    <div>
                                      <h4 className="font-bold text-sm text-slate-900">Mengadaptasi konsep modernitas</h4>
                                      <p className="text-xs text-slate-500">keterbaruan metode, dan efisiensi teknologi kerja</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-3 pb-4 border-b border-slate-200/50 mb-4">
                                    <div className="w-8 h-8 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-500 text-sm font-bold">
                                      JAYA
                                    </div>
                                    <div>
                                      <h4 className="font-bold text-sm text-slate-900">Melambangkan kejayaan</h4>
                                      <p className="text-xs text-slate-500">keberhasilan, keberlanjutan usaha, dan kemakmuran bersama</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-3 pb-4 border-b border-slate-200/50 mb-4">
                                    <div className="w-8 h-8 rounded-xl bg-slate-500/20 flex items-center justify-center text-slate-400 text-sm font-bold">
                                      BARU
                                    </div>
                                    <div>
                                      <h4 className="font-bold text-sm text-slate-900">Menyimbolkan semangat regenerasi</h4>
                                      <p className="text-xs text-slate-500">keterbukaan terhadap inovasi, kesegaran ide, dan kesiapan bertransformasi</p>
                                    </div>
                                  </div>
                                </div>
              
                                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-8 mb-6">Filosofi Penanggalan</h2>
                                <div className="space-y-4">
                                  <div className="flex items-center gap-3 pb-4 border-b border-slate-200/50 mb-4">
                                    <div className="w-8 h-8 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-500 text-sm font-bold">
                                      17 April 2017
                                    </div>
                                    <div>
                                      <h4 className="font-bold text-sm text-slate-900">Pendirian</h4>
                                      <p className="text-xs text-slate-500">Angka 17 identik dengan semangat kemandirian dan keberanian mengambil inisiatif terobosan usaha</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-3 pb-4 border-b border-slate-200/50 mb-4">
                                    <div className="w-8 h-8 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-500 text-sm font-bold">
                                      08 Juli 2026
                                    </div>
                                    <div>
                                      <h4 className="font-bold text-sm text-slate-900">Perubahan</h4>
                                      <p className="text-xs text-slate-500">Transformasi struktur manajerial yang lebih komprehensif guna memperluas kapasitas kerja</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
              
                          <div className="lg:col-span-6">
                            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-orange-50">
                              <img
                                src="https://images.unsplash.com/photo-1541888946425-d0fbb186156f?w=800&q=80"
                                alt="Filosofi dan Sejarah CV Modern Jaya Baru"
                                className="w-full h-96 object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-orange-200">
                                <div className="flex items-center gap-3">
                                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center font-black text-xl">
                                    HK
                                  </div>
                                  <div>
                                    <h4 className="font-extrabold text-sm text-slate-900">
                                      CV MODERN JAYA BARU
                                    </h4>
                                    <p className="text-xs text-orange-600 font-semibold">
                                      General Contractor & Leveransier
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>
              
                    {/* 7. Visi & Misi */}
                    <section className="py-24 bg-white">
                      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-12 gap-12 items-center">
                          <div className="lg:col-span-6">
                            <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-orange-50 bg-white">
                              <div className="border-b border-orange-100/60 bg-orange-50/30 text-orange-700 text-xs font-bold uppercase tracking-wider py-3">
                                <span className="mr-3">VISI & MISI</span>
                                <span>Tujuan dan Arah Perusahaan</span>
                              </div>
                              <div className="p-6">
                                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-6">Visi Kami</h2>
                                <p className="text-slate-600 leading-relaxed text-sm sm:text-base mb-6">
                                  Menjadi perusahaan konstruksi yang modern, inovatif, dan berdaya saing unggul dengan mengedepankan efisiensi metode pelaksanaan serta mutu berkelanjutan.
                                </p>
                                <ul className="space-y-3 text-slate-600 text-sm sm:text-base">
                                  <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                                    <span>
                                      Mengintegrasikan teknologi dan metode konstruksi terkini guna meningkatkan efisiensi serta ketepatan pengerjaan proyek.
                                    </span>
                                  </li>
                                  <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                                    <span>
                                      Menghasilkan infrastruktur berkualitas tinggi melalui manajemen proyek yang profesional dan sistematis.
                                    </span>
                                  </li>
                                  <li className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                                    <span>
                                      Mendorong pertumbuhan organisasi yang adaptif, dinamis, dan memberikan nilai tambah bagi sektor pembangunan daerah maupun nasional.
                                    </span>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
              
                          <div className="lg:col-span-6">
                            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-orange-50 bg-[#f8fafc]">
                              <img
                                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80"
                                alt="Visi dan Misi CV Modern Jaya Baru"
                                className="w-full h-96 object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-orange-200">
                                <div className="flex items-center gap-3">
                                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center font-black text-xl">
                                    HK
                                  </div>
                                  <div>
                                    <h4 className="font-extrabold text-sm text-slate-900">
                                      CV MODERN JAYA BARU
                                    </h4>
                                    <p className="text-xs text-orange-600 font-semibold">
                                      General Contractor & Leveransier
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>
              
                    {/* 8. Why Choose Us (Keunggulan) */}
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

      {/* 9. Featured Projects Showcase */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 font-bold text-xs uppercase tracking-wider mb-2">
                <Layers className="w-3.5 h-3.5" /> Portofolio Pekerjaan
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Proyek Unggulan Terbaru
              </h2>
            </div>
            <Link
              to="/proyek"
              className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 hover:text-orange-700 uppercase tracking-wider"
            >
              <span>Lihat Semua Proyek</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((proj, idx) => (
              <div
                key={idx}
                className="group rounded-2xl overflow-hidden border border-orange-100 bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-orange-600 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    {proj.category}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                      <span>{proj.location}</span>
                      <span className="font-semibold text-orange-600">{proj.year}</span>
                    </div>
                    <h3 className="font-bold text-base text-slate-900 group-hover:text-orange-600 transition-colors">
                      {proj.title}
                    </h3>
                  </div>
                  <Link
                    to="/proyek"
                    className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-orange-600 uppercase tracking-wider"
                  >
                    <span>Detail Proyek</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Consultation & Contact Banner */}
      <section className="py-20 bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="bg-white/20 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-sm">
            Survei Lokasi & Konsultasi Gratis
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Siap Mewujudkan Bangunan Kokoh & Pengecatan Elegan?
          </h2>
          <p className="text-orange-100 text-base sm:text-lg max-w-2xl mx-auto font-normal">
            Hubungi tim {companyProfile?.company_name || "CV Modern Jaya Baru"} sekarang. Kami siap membantu mulai dari perhitungan estimasi biaya (RAB), pemilihan warna cat, hingga pengerjaan tuntas bergaransi.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <a
              href="https://wa.me/6281234567890?text=Halo%20CV%20Modern%20Jaya%20Baru,%20saya%20ingin%20konsultasi%20proyek%20konstruksi/pengecatan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-orange-600 hover:bg-orange-50 font-bold px-8 py-4 rounded-xl shadow-xl text-sm uppercase tracking-wide transition-all transform hover:-translate-y-0.5"
            >
              <Phone className="w-5 h-5 text-orange-600" />
              Chat WhatsApp (+62 812-3456-7890)
            </a>
            <Link
              to="/pelayanan"
              className="inline-flex items-center justify-center gap-2 border-2 border-white bg-transparent hover:bg-white/10 text-white font-bold px-8 py-4 rounded-xl text-sm uppercase tracking-wide transition-all"
            >
              Lihat Rincian Biaya & Paket
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;