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
  ArrowRight,
  RefreshCw,
  Star,
  MessageSquareText,
  Send,
  UserRound,
  MapPin,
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

interface GoogleReview {
  id: string;
  name: string;
  location: string;
  rating: number;
  review_text: string;
  created_at: string;
}

const Perusahaan = () => {
  const location = useLocation();

  const [companyProfile, setCompanyProfile] = useState<CompanyProfile | null>(null);
    const [philosophies, setPhilosophies] = useState<Record<string, string>>({});
    const [googleReviews, setGoogleReviews] = useState<GoogleReview[]>([]);
    const [loading, setLoading] = useState(true);
    const [reviewForm, setReviewForm] = useState({ name: "", location: "", rating: 5, review_text: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);
  
    useEffect(() => {
      fetchData();
    }, []);
  
    const handleReviewSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setIsSubmitting(true);
  
      try {
        const { error } = await supabase.from("google_reviews").insert({
          name: reviewForm.name,
          location: reviewForm.location,
          rating: reviewForm.rating,
          review_text: reviewForm.review_text,
        });
  
        if (error) throw error;
  
        setReviewForm({ name: "", location: "", rating: 5, review_text: "" });
        await fetchData();
      } catch (error) {
        console.error("Error submitting review:", error);
      } finally {
        setIsSubmitting(false);
      }
    };
  
    const fetchData = async () => {
      try {
        const [profileRes, philosophyRes, reviewsRes] = await Promise.all([
          supabase.from("company_profile").select("*").single(),
          supabase.from("company_philosophy").select("*"),
          supabase.from("google_reviews").select("*").order("created_at", { ascending: false }).limit(10),
        ]);
  
        if (profileRes.data) setCompanyProfile(profileRes.data);
        if (philosophyRes.data) {
          const philosophyMap: Record<string, string> = {};
          philosophyRes.data.forEach((item: Philosophy) => {
            philosophyMap[item.philosophy_key] = item.philosophy_value;
          });
          setPhilosophies(philosophyMap);
        }
        if (reviewsRes.data) setGoogleReviews(reviewsRes.data as GoogleReview[]);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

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

  const organization = [
    {
      name: "Afifuddin",
      role: "Direktur",
      icon: Briefcase,
      color: "from-orange-600 to-amber-600",
      border: "border-orange-400",
      bg: "bg-white/20",
    },
    {
      name: "Mansur, S",
      role: "Wakil Direktur I",
      icon: HardHat,
      color: "from-orange-600 to-amber-600",
      border: "border-orange-400",
      bg: "bg-white/20",
    },
    {
      name: "Wahyudi El Syanuri",
      role: "Wakil Direktur II",
      icon: FileBadge,
      color: "from-orange-600 to-amber-600",
      border: "border-orange-400",
      bg: "bg-white/20",
    },
    {
      name: "Rieja Alfath Ramadhan",
      role: "Wakil Direktur III",
      icon: Trophy,
      color: "from-orange-600 to-amber-600",
      border: "border-orange-400",
      bg: "bg-white/20",
    },
    {
      name: "Bob Rotama",
      role: "Komanditer",
      icon: ShieldCheck,
      color: "from-orange-600 to-amber-600",
      border: "border-orange-400",
      bg: "bg-white/20",
    },
  ];

  return (
    <Layout>
      {/* 1. Hero Section & Profil Perusahaan */}
      <section id="profil" className="relative py-20 bg-gradient-to-b from-orange-50/70 via-white to-white border-b border-orange-100/60">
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
                <ul className="space-y-3.5 text-slate-300 text-sm sm:text-base">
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Google Reviews */}
                  <section id="google-reviews" className="py-20 bg-gradient-to-b from-orange-50/50 to-white scroll-mt-20">
                    <div className="max-w-7xl mx-auto px-6">
                      <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 border border-orange-300 text-orange-700 text-xs font-bold uppercase tracking-wider mb-4">
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2L15.09 8.26L21.5 9.27L16.5 14.47L18.37 20.73L12 17.77L5.63 20.73L7.5 14.47L2.5 9.27L8.91 8.26L12 2Z"></path>
                          </svg> Google Reviews
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                          Apa Kata Pelanggan?
                        </h2>
                        <p className="text-slate-600 mt-3 text-sm sm:text-base">
                          Rating 4.9/5 dari Google Maps. Silakan cek halaman Google Maps kami untuk testimoni asli pelanggan kami.
                        </p>
                      </div>
      
                      <div className="grid md:grid-cols-2 gap-8 mb-12">
                        {googleReviews.length > 0 ? (
                          googleReviews.map((review, index) => (
                            <div key={index} className="bg-white rounded-2xl p-8 border border-orange-100 shadow-lg hover:shadow-xl transition-shadow">
                              <div className="flex items-start gap-4">
                                <div className="w-14 h-14 rounded-full overflow-hidden bg-slate-200 flex-shrink-0">
                                  <img src={`https://ui-avatars.com/api/name=${encodeURIComponent(review.name)}&background=random`} alt={review.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-bold text-slate-900">{review.name}</h4>
                                    <div className="flex items-center gap-1 text-orange-500">
                                      <Star className="w-4 h-4" />
                                      <span className="text-sm font-semibold">{review.rating}.0</span>
                                    </div>
                                  </div>
                                  <p className="text-xs text-slate-500 mb-3">
                                    {review.location}, {new Date(review.created_at).toLocaleDateString('id-ID', { year: 'numeric' })}
                                  </p>
                                  <p className="text-slate-600 text-sm leading-relaxed">
                                    "{review.review_text}"
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))
                        ) : (
                          <>
                            {/* Customer Review Card */}
                            <div className="bg-white rounded-2xl p-8 border border-orange-100 shadow-lg hover:shadow-xl transition-shadow">
                              <div className="flex items-start gap-4">
                                <div className="w-14 h-14 rounded-full overflow-hidden bg-slate-200 flex-shrink-0">
                                  <img src="https://ui-avatars.com/api/name=John+Doe&background=random" alt="Customer" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-bold text-slate-900">John Doe</h4>
                                    <div className="flex items-center gap-1 text-orange-500">
                                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                        <path d="M12 2L15.09 8.26L21.5 9.27L16.5 14.47L18.37 20.73L12 17.77L5.63 20.73L7.5 14.47L2.5 9.27L8.91 8.26L12 2Z"></path>
                                      </svg>
                                      <span className="text-sm font-semibold">5.0</span>
                                    </div>
                                  </div>
                                  <p className="text-xs text-slate-500 mb-3">Jakarta, 2024</p>
                                  <p className="text-slate-600 text-sm leading-relaxed">
                                    "Layanan renovasi rumah yang sangat profesional! Timnya tepat waktu, hasil kerja berkualitas, dan harga yang kompetitif. Rumah saya terlihat baru kembali!"
                                  </p>
                                </div>
                              </div>
                            </div>
      
                            {/* Customer Review Card */}
                            <div className="bg-white rounded-2xl p-8 border border-orange-100 shadow-lg hover:shadow-xl transition-shadow">
                              <div className="flex items-start gap-4">
                                <div className="w-14 h-14 rounded-full overflow-hidden bg-slate-200 flex-shrink-0">
                                  <img src="https://ui-avatars.com/api/name=Sarah+Smith&background=random" alt="Customer" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-bold text-slate-900">Sarah Smith</h4>
                                    <div className="flex items-center gap-1 text-orange-500">
                                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                        <path d="M12 2L15.09 8.26L21.5 9.27L16.5 14.47L18.37 20.73L12 17.77L5.63 20.73L7.5 14.47L2.5 9.27L8.91 8.26L12 2Z"></path>
                                      </svg>
                                      <span className="text-sm font-semibold">5.0</span>
                                    </div>
                                  </div>
                                  <p className="text-xs text-slate-500 mb-3">Bandung, 2024</p>
                                  <p className="text-slate-600 text-sm leading-relaxed">
                                    "Pengecatan profesional! Hasilnya luar biasa, tukang catnya ramah dan teliti. Sangat merekomendasikan jasa pengecatan mereka!"
                                  </p>
                                </div>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
      
                      {/* Add New Review Form */}
                      <div className="max-w-2xl mx-auto bg-white rounded-2xl p-8 border border-orange-100 shadow-lg">
                        <h3 className="text-2xl font-black text-slate-900 mb-6">Tambahkan Review Anda</h3>
                        <form onSubmit={handleReviewSubmit} className="space-y-5">
                          <div className="grid sm:grid-cols-2 gap-5">
                            <div>
                              <label htmlFor="review-name" className="block text-sm font-semibold text-slate-700 mb-2">Nama</label>
                              <div className="relative">
                                <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-orange-400" />
                                <input
                                  id="review-name"
                                  type="text"
                                  value={reviewForm.name}
                                  onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                                  placeholder="Masukkan nama Anda"
                                  className="w-full rounded-xl border border-slate-200 pl-11 pr-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all"
                                  required
                                />
                              </div>
                            </div>
                            <div>
                              <label htmlFor="review-location" className="block text-sm font-semibold text-slate-700 mb-2">Lokasi</label>
                              <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-orange-400" />
                                <input
                                  id="review-location"
                                  type="text"
                                  value={reviewForm.location}
                                  onChange={(e) => setReviewForm({ ...reviewForm, location: e.target.value })}
                                  placeholder="Contoh: Jakarta"
                                  className="w-full rounded-xl border border-slate-200 pl-11 pr-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all"
                                  required
                                />
                              </div>
                            </div>
                          </div>
      
                          <div>
                            <label htmlFor="review-rating" className="block text-sm font-semibold text-slate-700 mb-2">Rating</label>
                            <select
                              id="review-rating"
                              value={reviewForm.rating}
                              onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all"
                            >
                              {[5, 4, 3, 2, 1].map((rating) => (
                                <option key={rating} value={rating}>{rating} Bintang</option>
                              ))}
                            </select>
                          </div>
      
                          <div>
                            <label htmlFor="review-text" className="block text-sm font-semibold text-slate-700 mb-2">Pesan Review</label>
                            <div className="relative">
                              <MessageSquareText className="absolute left-4 top-4 w-4 h-4 text-orange-400" />
                              <textarea
                                id="review-text"
                                value={reviewForm.review_text}
                                onChange={(e) => setReviewForm({ ...reviewForm, review_text: e.target.value })}
                                placeholder="Ceritakan pengalaman Anda bekerja sama dengan CV Modern Jaya Baru..."
                                rows={4}
                                className="w-full rounded-xl border border-slate-200 pl-11 pr-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all resize-none"
                                required
                              />
                            </div>
                          </div>
      
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all text-sm uppercase tracking-wide disabled:opacity-60 disabled:cursor-not-allowed"
                          >
                            <Send className="w-4 h-4" />
                            {isSubmitting ? "Mengirim..." : "Kirim Review"}
                          </button>
                        </form>
                      </div>
      
                      <div className="text-center">
                        <a
                          href="https://maps.google.com/?q=CV+Modern+Jaya+Baru+Jakarta"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-white text-orange-600 hover:bg-orange-50 border border-orange-300 font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all text-sm uppercase tracking-wide"
                        >
                          Lihat Review Lengkap di Google Maps
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M7 17L17 7M17 7H7M17 7V17"></path>
                          </svg>
                        </a>
                      </div>
                    </div>
                  </section>

      {/* 4. Struktur Organisasi */}
      <section id="struktur" className="py-20 bg-white scroll-mt-20 border-t border-slate-100">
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
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {organization.map((member, index) => {
                const MemberIcon = member.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-5 shadow-md text-center border border-orange-200 hover:border-orange-500 transition-colors flex flex-col items-center justify-center space-y-3"
                  >
                    <div className={`w-12 h-12 rounded-full ${member.bg} border ${member.border} flex items-center justify-center`}>
                      <MemberIcon className="w-5 h-5 text-white" />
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
              href="mailto:cv.modernjaya@gmail.com"
              className="inline-flex items-center gap-2 bg-white text-orange-600 hover:bg-orange-50 font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all text-sm uppercase tracking-wide"
            >
              Kirim Surat Penawaran
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/6281234567890"
              className="inline-flex items-center gap-2 bg-[#0f172a] hover:bg-black text-white font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all text-sm uppercase tracking-wide border border-slate-700"
            >
              Hubungi WhatsApp
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Perusahaan;