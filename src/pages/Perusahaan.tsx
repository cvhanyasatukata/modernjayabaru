import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import {
  Building2,
  Target,
  Users,
  ShieldCheck,
  CheckCircle2,
  HardHat,
  Trophy,
  Briefcase,
  Compass,
  FileBadge,
  RefreshCw,
  MessageSquareText,
  Send,
  UserRound,
  MapPin,
  Award,
  Sparkles,
  Star,
  Zap,
  Check,
  ChevronRight,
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

interface PhilosophyItem {
  id?: string;
  philosophy_key: string;
  philosophy_value: string;
}

interface GoogleReview {
  id: string;
  name: string;
  location: string;
  rating: number;
  review_text: string;
  image_url: string | null;
  created_at: string;
}

const Perusahaan = () => {
  const location = useLocation();

  const [companyProfile, setCompanyProfile] = useState<CompanyProfile | null>(null);
  const [philosophyList, setPhilosophyList] = useState<PhilosophyItem[]>([]);
  const [googleReviews, setGoogleReviews] = useState<GoogleReview[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Review submission state
  const [reviewForm, setReviewForm] = useState({
    name: "",
    location: "",
    rating: 5,
    review_text: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    fetchData();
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

  const fetchData = async () => {
    try {
      setLoading(true);
      const [profileRes, philosophyRes, reviewsRes] = await Promise.all([
        supabase.from("company_profile").select("*").single(),
        supabase.from("company_philosophy").select("*").order("created_at", { ascending: true }),
        supabase.from("google_reviews").select("*").order("created_at", { ascending: false }).limit(20),
      ]);

      if (profileRes.data) setCompanyProfile(profileRes.data);
      if (philosophyRes.data && philosophyRes.data.length > 0) {
        setPhilosophyList(philosophyRes.data);
      } else {
        setPhilosophyList([
          {
            philosophy_key: "Moden",
            philosophy_value: "Mengadaptasi konsep modernitas (modernity), keterbaruan metode, dan efisiensi teknologi kerja.",
          },
          {
            philosophy_key: "Jaya",
            philosophy_value: "Melambangkan kejayaan, keberhasilan, keberlanjutan usaha, dan kemakmuran bersama bagi seluruh mitra maupun pekerja.",
          },
          {
            philosophy_key: "Baru",
            philosophy_value: "Menyimbolkan semangat regenerasi, keterbukaan terhadap inovasi, kesegaran ide, dan kesiapan bertransformasi mengikuti tuntutan zaman.",
          },
          {
            philosophy_key: "Integritas & Transparansi",
            philosophy_value: "Menjaga kejujuran anggaran RAB, kejelasan mutu spesifikasi material, dan akuntabilitas pengerjaan.",
          },
          {
            philosophy_key: "Kualitas Standar Tinggi",
            philosophy_value: "Mengutamakan hasil konstruksi dan finishing terbaik yang kokoh, berestetika, dan tahan lama.",
          },
          {
            philosophy_key: "Ketepatan Waktu",
            philosophy_value: "Komitmen disiplin waktu pelaksanaan dan pengiriman material sesuai jadwal kontrak kerja.",
          },
        ]);
      }
      if (reviewsRes.data) setGoogleReviews(reviewsRes.data as GoogleReview[]);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewForm.name || !reviewForm.location || !reviewForm.review_text) {
      alert("Harap lengkapi semua field review");
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("google_reviews").insert({
        name: reviewForm.name,
        location: reviewForm.location,
        rating: reviewForm.rating,
        review_text: reviewForm.review_text,
        user_id: null,
        image_url: null,
      });

      if (error) throw error;

      setReviewForm({ name: "", location: "", rating: 5, review_text: "" });
      setSubmitSuccess(true);
      await fetchData();
      setTimeout(() => setSubmitSuccess(false), 6000);
    } catch (error) {
      console.error("Error submitting review:", error);
      alert(error instanceof Error ? error.message : "Terjadi kesalahan saat mengirim review");
    } finally {
      setIsSubmitting(false);
    }
  };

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

        const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
          Direktur: Briefcase,
          "Wakil Direktur I": HardHat,
          "Wakil Direktur II": FileBadge,
          "Wakil Direktur III": Trophy,
          Komanditer: ShieldCheck,
        };

        if (data) {
          setOrganization(
            data.map((exec: any) => ({
              name: exec.name,
              role: exec.role,
              icon: iconMap[exec.role] || Compass,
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
                  <Compass className="w-7 h-7" />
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

      {/* 3. Nilai Perusahaan (Filosofi & Nilai Inti) */}
      <section id="nilai-perusahaan" className="py-20 bg-gradient-to-b from-white via-orange-50/40 to-white scroll-mt-20 border-b border-orange-100/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 border border-orange-300 text-orange-700 text-xs font-bold uppercase tracking-wider mb-4">
              <Award className="w-3.5 h-3.5" /> Nilai & Filosofi
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
              Nilai-Nilai Perusahaan
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              Fondasi moral, profesionalisme, dan filosofi nama CV Modern Jaya Baru yang senantiasa menjiwai setiap karya kami.
            </p>
          </div>

          {/* Philosophy Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {philosophyList.map((item, index) => {
              const isNameOrigin = ["Moden", "Jaya", "Baru"].some(
                (k) => item.philosophy_key.toLowerCase().includes(k.toLowerCase())
              );

              return (
                <div
                  key={index}
                  className={`rounded-2xl p-7 transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                    isNameOrigin
                      ? "bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-xl shadow-orange-500/20 transform hover:-translate-y-1"
                      : "bg-white border border-slate-200 text-slate-900 shadow-md hover:shadow-xl hover:border-orange-300 transform hover:-translate-y-1"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm ${
                          isNameOrigin
                            ? "bg-white/20 text-white border border-white/30"
                            : "bg-orange-100 text-orange-600 border border-orange-200"
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <Sparkles
                        className={`w-5 h-5 ${isNameOrigin ? "text-orange-200" : "text-orange-400"}`}
                      />
                    </div>
                    <h3
                      className={`text-xl font-black mb-3 ${
                        isNameOrigin ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {item.philosophy_key}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isNameOrigin ? "text-orange-50" : "text-slate-600"
                      }`}
                    >
                      {item.philosophy_value}
                    </p>
                  </div>
                  <div
                    className={`mt-6 pt-4 border-t flex items-center gap-2 text-xs font-bold ${
                      isNameOrigin ? "border-white/20 text-orange-100" : "border-slate-100 text-orange-600"
                    }`}
                  >
                    <Check className="w-4 h-4" /> Komitmen Mutu CV MJB
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Google Reviews */}
      <section id="google-reviews" className="py-20 bg-slate-50 scroll-mt-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 border border-orange-300 text-orange-700 text-xs font-bold uppercase tracking-wider mb-4">
              <Star className="w-3.5 h-3.5 fill-orange-500 text-orange-500" /> Google Reviews & Testimoni
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
              Apa Kata Klien & Pelanggan Kami?
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              Rating 4.9/5 dari ulasan pelanggan di Google Maps. Kami berterima kasih atas kepercayaan seluruh mitra kerja.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 max-w-6xl mx-auto mb-12">
            {/* Reviews List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between pb-2">
                <h3 className="font-black text-slate-900 text-lg flex items-center gap-2">
                  <MessageSquareText className="w-5 h-5 text-orange-500" /> Ulasan Klien ({googleReviews.length})
                </h3>
                <span className="text-xs font-bold text-orange-600 bg-orange-100 px-3 py-1 rounded-full">
                  ★ 4.9 dari 5.0
                </span>
              </div>

              {googleReviews.length === 0 ? (
                <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500 text-sm">
                  Belum ada ulasan yang ditampilkan. Jadilah yang pertama memberikan review!
                </div>
              ) : (
                <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                  {googleReviews.map((review) => (
                    <div
                      key={review.id}
                      className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-orange-300 transition space-y-2.5"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-orange-500 to-amber-500 text-white font-black text-xs flex items-center justify-center">
                            {review.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-900 text-sm">{review.name}</h4>
                            <p className="text-xs text-slate-500 flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-orange-400" /> {review.location}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-3.5 h-3.5 ${
                                star <= review.rating
                                  ? "text-yellow-400 fill-yellow-400"
                                  : "text-slate-200"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        "{review.review_text}"
                      </p>
                      <span className="text-[10px] text-slate-400 block pt-1">
                        {new Date(review.created_at).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Add Review Form */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-orange-200 shadow-lg">
                <h3 className="text-xl font-black text-slate-900 mb-1">Berikan Ulasan Anda</h3>
                <p className="text-xs text-slate-500 mb-5">Pengalaman Anda sangat berharga untuk peningkatan mutu layanan kami.</p>

                {submitSuccess ? (
                  <div className="p-6 rounded-xl bg-green-50 border border-green-200 text-center space-y-2">
                    <CheckCircle2 className="w-10 h-10 text-green-500 mx-auto" />
                    <h4 className="font-bold text-green-800 text-sm">Terima Kasih atas Ulasan Anda!</h4>
                    <p className="text-xs text-green-600">Review Anda berhasil dikirim dan tersinkronisasi.</p>
                  </div>
                ) : (
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Nama Lengkap</label>
                      <div className="relative">
                        <UserRound className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-400" />
                        <input
                          type="text"
                          required
                          value={reviewForm.name}
                          onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                          placeholder="Nama Anda"
                          className="w-full text-xs rounded-xl border border-slate-200 pl-10 pr-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Kota / Lokasi Proyek</label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-400" />
                        <input
                          type="text"
                          required
                          value={reviewForm.location}
                          onChange={(e) => setReviewForm({ ...reviewForm, location: e.target.value })}
                          placeholder="Contoh: Jakarta / Surabaya"
                          className="w-full text-xs rounded-xl border border-slate-200 pl-10 pr-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Rating Bintang</label>
                      <select
                        value={reviewForm.rating}
                        onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                        className="w-full text-xs rounded-xl border border-slate-200 px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-400"
                      >
                        <option value={5}>⭐⭐⭐⭐⭐ (5 Bintang - Sangat Puas)</option>
                        <option value={4}>⭐⭐⭐⭐ (4 Bintang - Puas)</option>
                        <option value={3}>⭐⭐⭐ (3 Bintang - Cukup)</option>
                        <option value={2}>⭐⭐ (2 Bintang - Kurang)</option>
                        <option value={1}>⭐ (1 Bintang - Sangat Kurang)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Ulasan / Testimoni</label>
                      <textarea
                        required
                        rows={3}
                        value={reviewForm.review_text}
                        onChange={(e) => setReviewForm({ ...reviewForm, review_text: e.target.value })}
                        placeholder="Ceritakan pengalaman Anda bekerja sama dengan kami..."
                        className="w-full text-xs rounded-xl border border-slate-200 p-3 focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 px-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-md shadow-orange-600/20 disabled:opacity-60"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {isSubmitting ? "Mengirim..." : "Kirim Review"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div className="text-center">
            <a
              href="https://maps.google.com/?q=CV+Modern+Jaya+Baru+Jakarta"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-orange-600 hover:bg-orange-50 border border-orange-300 font-bold px-6 py-3.5 rounded-xl shadow-md transition-all text-xs uppercase tracking-wide"
            >
              Lihat Profil & Review Lengkap di Google Maps
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. Struktur Organisasi */}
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
          <p className="text-orange-100 text-sm sm:text-base mb-8 max-w-2xl mx-auto">
            Kami siap menjadi mitra konstruksi dan leveransier terbaik untuk proyek komersial maupun hunian pribadi Anda.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0f172a] hover:bg-black text-white font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all text-xs uppercase tracking-wide border border-slate-700"
            >
              Hubungi Kami via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Perusahaan;