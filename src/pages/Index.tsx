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
        {/* 0. Company Profile Section - MODEN JAYA BARU */}
                <section
                  className="py-20 relative overflow-hidden text-white"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  <div className="absolute inset-0 bg-black/60 z-0"></div>
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                      <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
                        MODEN JAYA BARU
                      </h2>
                      <p className="text-lg text-orange-100 mb-8 max-w-2xl mx-auto">
                        Modern, Jaya, Baru - Membangun Masa Depan dengan Konstruksi Berkualitas
                      </p>
                      
                      <div className="space-y-4 text-sm text-orange-100 leading-relaxed">
                        <p>
                          <strong>Legalitas:</strong> Didirikan berdasarkan Akta No. 19 pada 17 April 2017, diperbarui melalui Akta No. 10 pada 08 Juli 2026. Perusahaan bergerak di bidang kontraktor pelaksana, rekayasa sipil, serta pengadaan.
                        </p>
                        <p>
                          <strong>Pengurus:</strong> Direktur (Afifuddin), Wakil Direktur I (Mansur, S), Wakil Direktur II (Wahyudi El Syanuri), Wakil Direktur III (Rieja Alfath Ramadhan), Komanditer (Bob Rotama).
                        </p>
                      </div>
                      
                      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                          <h3 className="font-bold text-lg mb-3 text-white">Filosofi Nama:</h3>
                          <div className="space-y-2 text-xs">
                            <p><strong>Moden:</strong> Modernitas & efisiensi teknologi.</p>
                            <p><strong>Jaya:</strong> Kejayaan & keberlanjutan usaha.</p>
                            <p><strong>Baru:</strong> Inovasi & regenerasi.</p>
                          </div>
                        </div>
                        
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                          <h3 className="font-bold text-lg mb-3 text-white">Filosofi Penanggalan:</h3>
                          <div className="space-y-2 text-xs">
                            <p><strong>17 April 2017:</strong> Semangat kemandirian & keberanian.</p>
                            <p><strong>08 Juli 2026:</strong> Transformasi struktur manajerial.</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                        <h3 className="font-bold text-lg mb-3 text-white">Visi:</h3>
                        <p className="text-sm mb-4">Menjadi perusahaan konstruksi modern, inovatif, dan berdaya saing unggul.</p>
                        
                        <h3 className="font-bold text-lg mb-3 text-white">Misi:</h3>
                        <ul className="text-xs space-y-2 text-left">
                          <li>○ Mengintegrasikan teknologi terkini untuk efisiensi proyek.</li>
                          <li>○ Menghasilkan infrastruktur berkualitas tinggi.</li>
                          <li>○ Mendorong pertumbuhan organisasi adaptif & dinamis.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </section>
  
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

      {/* 5. Why Choose Us (Keunggulan) */}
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

      {/* 6. Featured Projects Showcase */}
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

      {/* 7. Consultation & Contact Banner */}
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