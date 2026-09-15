import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Hero } from "@/components/layout/Hero";
import { Layout } from "@/components/layout/Layout";
import {
  ShieldCheck,
      CheckCircle2,
      HardHat,
      ArrowRight,
      Clock,
      Sparkles,
      Ruler,
      Award,
      RefreshCw,
      Building,
      MapPin,
      Navigation,
      LocateFixed,
      Mail,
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
        </div>
      </section>
      
            {/* 6. Google Maps - Office Location */}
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
          </Layout>
        );
      };
      
      export default Index;