import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import {
  Building2,
  Target,
  Users,
  User,
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
  Zap,
  MessageSquareText,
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
  google_maps_url?: string;
}

interface Executive {
  id: string;
  role: string;
  name: string;
  sort_order: number;
}

const Perusahaan = () => {
  const location = useLocation();

  const [companyProfile, setCompanyProfile] = useState<CompanyProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState<any[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  useEffect(() => {
      const fetchData = async () => {
        try {
          setLoading(true);
          const { data, error } = await supabase.from("company_profile").select("*").single();
 
          if (data) setCompanyProfile(data);
          if (error) console.error("Error fetching data:", error);
        } catch (error) {
          console.error("Error fetching data:", error);
        } finally {
          setLoading(false);
        }
      };
 
      fetchData();

      const channel = supabase
        .channel("company_profile-realtime")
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

      return () => {
        supabase.removeChannel(channel);
      };
    }, []);

    // Fetch Google Reviews
    useEffect(() => {
      const fetchReviews = async () => {
        try {
          setReviewsLoading(true);
          const { data, error } = await supabase
            .from("google_reviews")
            .select("*")
            .order("created_at", { ascending: false });

          if (data) setReviews(data);
          if (error) console.error("Error fetching reviews:", error);
        } catch (error) {
          console.error("Error fetching reviews:", error);
        } finally {
          setReviewsLoading(false);
        }
      };

      fetchReviews();

      const channel = supabase
        .channel("google_reviews-realtime")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "google_reviews" },
          (payload) => {
            if (payload.eventType === "INSERT") {
              setReviews((current) => [payload.new as any, ...current]);
            } else if (payload.eventType === "DELETE") {
              setReviews((current) => current.filter((r) => r.id !== payload.old.id));
            } else if (payload.eventType === "UPDATE") {
              setReviews((current) =>
                current.map((r) => (r.id === payload.new.id ? (payload.new as any) : r))
              );
            }
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }, []);
   
      useEffect(() => {
    if (!loading && location.hash) {
      setTimeout(() => {
        const element = document.querySelector(location.hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [loading, location]);

  // Fetch organization from Supabase
  const [organization, setOrganization] = useState<
    Array<{
      name: string;
      role: string;
      icon: React.ComponentType<{ className?: string }>;
      color: string;
      border: string;
      bg: string;
    }>
  >([]);

  useEffect(() => {
    const fetchOrganization = async () => {
      try {
        const { data, error } = await supabase
          .from("company_executives")
          .select("*")
          .order("sort_order", { ascending: true });

        if (error) throw error;

        if (data) {
          setOrganization(
            data.map((exec: Executive) => ({
              name: exec.name,
              role: exec.role,
              icon: User,
              color: "from-orange-600 to-amber-600",
              border: "border-orange-400",
              bg: "bg-white/20",
            }))
          );
        }
      } catch (error) {
        console.error("Error fetching organization:", error);
      }
    };

    fetchOrganization();

    const channel = supabase
              .channel("company_executives-realtime")
              .on(
                "postgres_changes",
                { event: "*", schema: "public", table: "company_executives" },
                (payload) => {
                  const newExec = payload.new as Executive;
                  if (payload.eventType === "DELETE") {
                    setOrganization((current) => current.filter((o) => o.name !== newExec.name));
                  } else if (payload.eventType === "INSERT") {
                    setOrganization((current) => [
                      ...current,
                      {
                        name: newExec.name,
                        role: newExec.role,
                        icon: User,
                        color: "from-orange-600 to-amber-600",
                        border: "border-orange-400",
                        bg: "bg-white/20",
                      },
                    ]);
                  } else if (payload.eventType === "UPDATE") {
                    setOrganization((current) =>
                      current.map((o) => (o.name === newExec.name ? { ...o, name: newExec.name, role: newExec.role } : o))
                    );
                  }
                }
              )
              .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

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
      {/* 1. Hero Section & Profil Perusahaan */}
      <section id="profil" className="relative py-20 bg-gradient-to-b from-orange-50/70 via-white to-white border-b border-orange-100/60 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/80 border border-orange-300 text-orange-700 text-xs font-bold uppercase tracking-wider mb-4">
              <Building2 className="w-3.5 h-3.5" /> Profil Perusahaan
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
              {companyProfile?.company_name || "CV Modern Jaya Baru"}
            </h1>
            <p className="text-lg text-slate-600 mt-4 leading-relaxed">
              {companyProfile?.description || "Mitra terpercaya dalam bidang General Contractor, Renovasi Bangunan, Pengecatan Profesional, dan Leveransier Material dengan komitmen mutu, ketepatan waktu, dan kepuasan pelanggan di setiap proyek."}
            </p>
          </div>

          {/* Profil Perusahaan Overview Grid */}
          <div className="grid lg:grid-cols-12 gap-12 items-center bg-white rounded-2xl p-8 sm:p-12 border border-slate-200 shadow-xl">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
                Dedikasi dan Pengalaman Membangun Sejak Berdiri
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                {companyProfile?.founded_date || "Didirikan"} dengan semangat untuk memberikan solusi konstruksi dan perbaikan fisik bangunan yang berstandar tinggi. Kami menangani berbagai jenis proyek mulai dari rumah tinggal, ruko, gedung perkantoran, fasilitas publik, hingga suplai material dan pengadaan alat teknik.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Dengan didukung oleh tim arsitek, mandor berpengalaman, dan tenaga kerja bersertifikat, kami menjamin setiap tahapan pekerjaan terencana dengan rapi, efisien dalam anggaran (RAB), dan tepat mutu.
              </p>

              {/* Legalitas Badges */}
              {(companyProfile?.akta_no || companyProfile?.akta_update) && (
                <div className="pt-4 border-t border-slate-100 grid sm:grid-cols-2 gap-3">
                  {companyProfile?.akta_no && (
                    <div className="bg-orange-50/60 p-3 rounded-xl border border-orange-200/80">
                      <span className="text-[11px] font-bold text-orange-700 uppercase block">Akta Pendirian</span>
                      <span className="text-xs text-slate-700 font-semibold">{companyProfile.akta_no}</span>
                    </div>
                  )}
                  {companyProfile?.akta_update && (
                    <div className="bg-orange-50/60 p-3 rounded-xl border border-orange-200/80">
                      <span className="text-[11px] font-bold text-orange-700 uppercase block">Akta Perubahan</span>
                      <span className="text-xs text-slate-700 font-semibold">{companyProfile.akta_update}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Logo CV Modern Jaya Baru */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-orange-50 to-amber-50 border-2 border-orange-200 p-8 sm:p-12 shadow-lg w-full max-w-md">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(251,146,60,0.15),transparent_60%)]"></div>
                <div className="relative flex flex-col items-center justify-center space-y-6 text-center">
                  <img
                    src="/logo-cv-modern-jaya-baru.png"
                    alt="Logo CV Modern Jaya Baru"
                    className="w-full h-auto max-h-64 object-contain drop-shadow-lg"
                  />
                  <p className="text-sm text-slate-600 font-medium">
                    General Contractor & Leveransier
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Visi & Misi */}
      <section id="visi-misi" className="py-20 bg-slate-900 text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-600/30 border border-orange-500/50 text-orange-300 text-xs font-bold uppercase tracking-wider mb-4">
              <Target className="w-3.5 h-3.5" /> Arah & Tujuan
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Visi & Misi Perusahaan
            </h2>
            <p className="text-slate-400 mt-3 text-sm sm:text-base">
              Panduan utama bagi seluruh jajaran manajemen dan staf CV Modern Jaya Baru dalam berkarya.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Visi */}
            <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between shadow-xl">
              <div className="absolute top-0 right-0 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>
              <div>
                <div className="w-14 h-14 rounded-2xl bg-orange-500/20 border border-orange-400/30 flex items-center justify-center text-orange-400 mb-6">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-black text-white mb-4">Visi Kami</h3>
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  "{companyProfile?.visi || 'Menjadi perusahaan kontraktor umum, renovasi, dan leveransier yang unggul, terpercaya, dan berdaya saing tinggi di tingkat regional maupun nasional melalui inovasi metode konstruksi, efisiensi kerja, dan integritas tanpa kompromi.'}"
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-slate-700/60 flex items-center gap-2 text-xs font-semibold text-orange-400">
                <ShieldCheck className="w-4 h-4" /> Standar Kualitas & K3 Teruji
              </div>
            </div>

            {/* Misi */}
            <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between shadow-xl">
              <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
              <div>
                <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400 mb-6">
                  <Target className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-black text-white mb-4">Misi Kami</h3>
                <div className="space-y-3.5 text-slate-300 text-sm sm:text-base">
                  {companyProfile?.misi ? (
                    <p className="whitespace-pre-line leading-relaxed">{companyProfile.misi}</p>
                  ) : (
                    <ul className="space-y-3.5">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                        <span>Mengintegrasikan teknologi dan metode konstruksi terkini guna meningkatkan efisiensi serta ketepatan pengerjaan proyek.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                        <span>Menghasilkan infrastruktur berkualitas tinggi melalui manajemen proyek yang profesional dan sistematis.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                        <span>Mendorong pertumbuhan organisasi yang adaptif, dinamis, dan memberikan nilai tambah bagi sektor pembangunan daerah maupun nasional.</span>
                      </li>
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Google Maps */}
            <section id="google-maps" className="py-20 bg-white scroll-mt-20">
              <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 border border-orange-300 text-orange-700 text-xs font-bold uppercase tracking-wider mb-4">
                    <Building2 className="w-4 h-4" /> Lokasi Kami
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                    Temukan Kami
                  </h2>
                  <p className="text-slate-600 mt-3 text-sm sm:text-base">
                    Kunjungi kantor kami di lokasi strategis.
                  </p>
                </div>
                
                <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-slate-100" style={{ height: '450px' }}>
                  {companyProfile?.google_maps_url ? (
                    <iframe
                      src={companyProfile.google_maps_url.replace('https://maps.app.goo.gl/', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3974.06875821888!2d95.319042!3d5.550012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzMnMDguMCJTIDk1crExNCLCVw!5e0!3m2!1sid!2sid!4v1726300800000!5m2!1sid!2sid')}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Lokasi Perusahaan"
                      className="w-full h-full"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-100">
                      <div className="text-center">
                        <Building2 className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                        <p className="text-slate-500">Peta tidak tersedia</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>

      {/* 4. Google Reviews */}
            <section id="google-reviews" className="py-20 bg-gradient-to-b from-orange-50/50 to-white scroll-mt-20">
              <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 border border-orange-300 text-orange-700 text-xs font-bold uppercase tracking-wider mb-4">
                    <MessageSquareText className="w-4 h-4" /> Google Reviews
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                    Apa Kata Pelanggan?
                  </h2>
                  <p className="text-slate-600 mt-3 text-sm sm:text-base">
                    Lihat ulasan pelanggan kami di Google Maps.
                  </p>
                </div>
                
                {reviewsLoading ? (
                  <div className="text-center py-8">
                    <div className="inline-flex items-center gap-2">
                      <RefreshCw className="w-5 h-5 animate-spin text-orange-500" />
                      <span className="text-slate-600">Memuat ulasan...</span>
                    </div>
                  </div>
                ) : reviews.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {reviews.map((review) => (
                      <div key={review.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h4 className="font-bold text-slate-900 text-lg">{review.name}</h4>
                            <p className="text-sm text-slate-600">{review.location}</p>
                          </div>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <span key={star} className={star <= review.rating ? "text-orange-400" : "text-slate-300"}>★</span>
                            ))}
                          </div>
                        </div>
                        <p className="text-slate-700 text-sm leading-relaxed mb-4">{review.review_text}</p>
                        {review.image_url && (
                          <div className="mt-4">
                            <img
                              src={review.image_url}
                              alt="Review image"
                              className="rounded-lg w-full h-auto max-h-48 object-cover"
                            />
                          </div>
                        )}
                        <div className="mt-4 pt-4 border-t border-slate-100">
                          <p className="text-xs text-slate-500">
                            {new Date(review.created_at).toLocaleDateString('id-ID', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
                    <MessageSquareText className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Belum ada ulasan</h3>
                    <p className="text-slate-600">Belum ada ulasan yang ditambahkan. Admin dapat menambahkan ulasan melalui panel admin.</p>
                  </div>
                )}
                
                <div className="text-center">
                  <a
                    href={companyProfile?.google_maps_url || "https://maps.google.com/?q=CV+Modern+Jaya+Baru+Jakarta"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl shadow-lg transition-all text-sm uppercase tracking-wide"
                  >
                    Lihat Semua Review di Google Maps
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17L17 7M17 7H7M17 7V17"></path>
                    </svg>
                  </a>
                </div>
              </div>
            </section>

      {/* 4. Struktur Organisasi */}
      <section id="struktur" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 border border-orange-300 text-orange-700 text-xs font-bold uppercase tracking-wider mb-4">
              <Users className="w-3.5 h-3.5" /> Hierarki & Tim Manajemen
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
              Struktur Organisasi
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              Susunan manajemen yang terorganisir rapi memastikan operasional proyek berjalan sistematis dan akuntabel.
            </p>
          </div>

          {/* Org Chart Visualization */}
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {organization.map((member, index) => {
                const MemberIcon = member.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md text-center border border-slate-200 hover:border-orange-400 transition-all flex flex-col items-center justify-center space-y-3"
                  >
                    <div className="w-12 h-12 rounded-full bg-orange-100 border border-orange-300 text-orange-600 flex items-center justify-center">
                      <MemberIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm leading-tight">{member.name}</h4>
                      <p className="text-xs text-orange-600 font-semibold mt-1">{member.role}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-amber-600 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            Bekerja Sama dengan CV Modern Jaya Baru
          </h2>
          <p className="text-orange-100 text-sm sm:text-base max-w-2xl mx-auto">
            Kami siap menjadi mitra konstruksi dan leveransier terbaik untuk proyek komersial maupun hunian pribadi Anda.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Perusahaan;