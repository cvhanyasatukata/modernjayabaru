import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/components/layout/Hero";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  Navigation,
  RefreshCw,
  Building,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { HomeSection } from "@/types/home";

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

const STATS = [
  { number: "250+", label: "Proyek Selesai", sub: "Hunian, Ruko & Gedung" },
  { number: "100%", label: "Kualitas Bergaransi", sub: "Material & Finishing Prima" },
  { number: "12+", label: "Tahun Berpengalaman", sub: "Sejak 2012 Melayani Klien" },
  { number: "99%", label: "Kepuasan Klien", sub: "Rekomendasi & Repeat Order" },
];

const DEFAULT_ADVANTAGES = [
  { icon: "Award", title: "Material & Cat Kualitas Premium", desc: "Menggunakan material bersertifikasi SNI dan produk cat resmi terpercaya anti pudar serta tahan cuaca ekstrem." },
  { icon: "HardHat", title: "Tenaga Ahli & Tukang Terlatih", desc: "Didukung mandor berpengalaman, arsitek lapangan, dan tim tukang cat profesional dengan standar pengerjaan tinggi." },
  { icon: "Clock", title: "Tepat Waktu & Sesuai Anggaran (RAB)", desc: "Perencanaan jadwal proyek (timeline) yang ketat dengan transparansi estimasi biaya tanpa biaya tersembunyi." },
  { icon: "ShieldCheck", title: "Garansi Pemeliharaan Pasca Proyek", desc: "Kami memberikan jaminan garansi perbaikan dan pemeliharaan untuk memastikan kepuasan jangka panjang Anda." },
];

const DEFAULT_FEATURES = [
  { title: "Konstruksi Gedung", desc: "Pembangunan gedung komersial dan hunian dengan standar bangunan kokoh." },
  { title: "Renovasi Rumah", desc: "Modernisasi ruang hunian sesuai tren terbaru dan kebutuhan keluarga." },
  { title: "Pengecatan Eksterior", desc: "Cat eksterior tahan lama dengan hasil warna rata dan profesional." },
  { title: "Pasokan Material", desc: "Penyediaan material berkualitas tinggi sesuai spesifikasi SNI." },
];

const ICON_MAP: Record<string, React.FC<any>> = {
  Award: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/><path d="M12 22V12"/></svg>,
  HardHat: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><path d="M12 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/></svg>,
  Clock: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  ShieldCheck: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>,
  Building2: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><line x1="8" x2="8" y1="6" y2="8"/><line x1="16" x2="16" y1="6" y2="8"/><line x1="12" x2="12" y1="6" y2="8"/><line x1="12" x2="12" y1="10" y2="8"/></svg>,
  Sparkles: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>,
  Phone: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  MapPin: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
  CheckCircle2: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  Building: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><line x1="8" x2="8" y1="6" y2="8"/><line x1="16" x2="16" y1="6" y2="8"/><line x1="12" x2="12" y1="6" y2="8"/></svg>,
  ArrowRight: (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
};

const getIcon = (name: string) => ICON_MAP[name] || ICON_MAP["Building2"];

const Index = () => {
  const [companyProfile, setCompanyProfile] = useState<CompanyProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [sections, setSections] = useState<HomeSection[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
      fetchData();
  
      // Real-time subscription for company_profile
      const profileChannel = supabase
        .channel("company_profile-realtime-index")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "company_profile" },
          (payload) => {
            const newProfile = payload.new as CompanyProfile;
            if (payload.eventType !== "DELETE") {
              setCompanyProfile(newProfile);
            }
          }
        )
        .subscribe();
  
      // Real-time subscription for home_sections
      const sectionsChannel = supabase
        .channel("home_sections-realtime-index")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "home_sections" },
          (payload) => {
            if (payload.eventType === "DELETE") {
              setSections((current) =>
                current.filter((s) => s.id !== payload.old.id)
              );
            } else if (payload.eventType === "INSERT") {
              setSections((current) => [...current, payload.new as HomeSection]);
            } else if (payload.eventType === "UPDATE") {
              setSections((current) =>
                current.map((s) => (s.id === payload.new.id ? (payload.new as HomeSection) : s))
              );
            }
          }
        )
        .subscribe();
  
      return () => {
        supabase.removeChannel(profileChannel);
        supabase.removeChannel(sectionsChannel);
      };
    }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [profileRes, sectionsRes] = await Promise.all([
        supabase.from("company_profile").select("*").single(),
        supabase.from("home_sections").select("*").order("sort_order"),
      ]);

      if (profileRes.data) setCompanyProfile(profileRes.data);
      if (sectionsRes.data) setSections(sectionsRes.data);
    } catch (err) {
      console.error("Error fetching data:", err);
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const getSection = (key: string) => sections.find((s) => s.section_key === key) || null;
  const getAdvantages = () => {
    const section = getSection("advantages");
    return (section?.metadata.items as { icon: string; title: string; desc: string }[]) || DEFAULT_ADVANTAGES;
  };
  const getFeatures = () => {
    const section = getSection("features");
    return (section?.metadata.items as { title: string; desc: string }[]) || DEFAULT_FEATURES;
  };

  const hero = getSection("hero");
  const about = getSection("about");
  const advantages = getAdvantages();
  const cta = getSection("cta");
  const location = getSection("location");
  const features = getFeatures();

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
    <Layout>
      {/* 1. Hero Section */}
      <Hero
        title={hero?.title || "Selamat Datang di CV Modern Jaya Baru"}
        subtitle={hero?.subtitle || "General Contractor & Leveransier Terpercaya"}
        description={hero?.description || ""}
        imageUrl={hero?.image_url || "/hero-bg.png"}
        buttonText={hero?.metadata.button_text || "Hubungi Kami"}
        buttonLink={hero?.metadata.button_link || "/kontak"}
      />

      {/* 2. About CV Modern Jaya Baru Highlight */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-orange-50">
                <img
                  src={about?.image_url || "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"}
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
                {about?.title || "Dedikasi Penuh Menghadirkan Konstruksi Kokoh & Estetika Cat Sempurna"}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                <strong>{companyProfile?.company_name || "CV Modern Jaya Baru"}</strong> {about?.description || "telah bertumbuh menjadi pilihan utama masyarakat dan korporasi untuk kebutuhan pembangunan gedung, renovasi perumahan, pengecatan arsitektural, dan pasokan material konstruksi terpercaya."}
              </p>

              <div className="space-y-3 pt-2">
                {(about?.metadata.highlight_1 || about?.metadata.highlight_2 || about?.metadata.highlight_3) && (
                  <>
                    {about?.metadata.highlight_1 && (
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-slate-900">{about.metadata.highlight_1}</h4>
                        </div>
                      </div>
                    )}
                    {about?.metadata.highlight_2 && (
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-slate-900">{about.metadata.highlight_2}</h4>
                        </div>
                      </div>
                    )}
                    {about?.metadata.highlight_3 && (
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-slate-900">{about.metadata.highlight_3}</h4>
                        </div>
                      </div>
                    )}
                  </>
                )}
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
              {about?.title || "Mengapa Memilih CV Modern Jaya Baru?"}
            </h2>
            <p className="text-slate-400 text-sm mt-3">
              {about?.subtitle || "Kualitas tanpa kompromi untuk memastikan setiap rupiah investasi bangunan Anda berharga dan bertahan lama."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((adv, index) => {
              const AdvIcon = getIcon(adv.icon);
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
            {cta?.title || "Siap Mewujudkan Bangunan Kokoh & Pengecatan Elegan?"}
          </h2>
          <p className="text-orange-100 text-base sm:text-lg max-w-2xl mx-auto font-normal">
            {cta?.description || "Hubungi tim CV Modern Jaya Baru sekarang. Kami siap membantu mulai dari perhitungan estimasi biaya (RAB), pemilihan warna cat, hingga pengerjaan tuntas bergaransi."}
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
              {location?.title || "Kunjungi Kantor Kami"}
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              {location?.subtitle || "Jl. Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320"}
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
                  {location?.description || "Jl. Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320"}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Clock className="w-4 h-4 text-orange-500 flex-shrink-0" />
                  <span>{location?.metadata.hours || "Senin - Sabtu: 08.30 - 17.30 WIB"}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Mail className="w-4 h-4 text-orange-500 flex-shrink-0" />
                  <span>{location?.metadata.email || "cv.modernjaya@gmail.com"}</span>
                </div>
              </div>

              <button
                              onClick={() => {
                                window.open(
                                  'https://maps.app.goo.gl/VrUJiKujKMCitL8KA',
                                  '_blank'
                                );
                              }}
                              className="w-full inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all text-sm uppercase tracking-wide"
                            >
                              <Navigation className="w-4 h-4" />
                              Lihat Lokasi & Ulasan di Google Maps
                            </button>
            </div>

            {/* Google Maps Embed */}
            <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-orange-200 shadow-lg h-96">
              <iframe
                src={location?.metadata.map_embed_url || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3974.06875821888!2d95.319042!3d5.550012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzMnMDguMCJTIDk1crExNCLCVw!5e0!3m2!1sid!2sid!4v1726300800000!5m2!1sid!2sid"}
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

      {/* 6. Features / Layanan */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 font-bold text-xs uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" /> {features?.section_label || "Fitur Unggulan"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
              {features?.title || "Layanan Kami"}
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              {features?.subtitle || "Pelayanan lengkap untuk semua kebutuhan konstruksi Anda"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item: { title: string; desc: string }, index: number) => (
              <div key={index} className="p-6 rounded-2xl bg-white border border-orange-200 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-bold text-base text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-black text-orange-600 mb-2">{stat.number}</div>
                <div className="font-bold text-slate-900 text-sm">{stat.label}</div>
                <div className="text-xs text-slate-500 mt-1">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
