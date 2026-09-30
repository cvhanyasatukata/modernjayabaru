import { Layout } from "@/components/layout/Layout";
import { JobCard } from "@/components/shared/JobCard";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { Briefcase, Loader2, Send, UserPlus, ShieldCheck, Award } from "lucide-react";

interface Job {
  id: string;
  title: string;
  department: string;
  type: string;
  created_at: string;
}

const GOOGLE_FORM_URL = "https://forms.gle/r4RtKa78M3J7DAgb9";

const Karir = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data, error } = await supabase
          .from("jobs")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setJobs(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        console.error("Error fetching jobs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();

    const channel = supabase
      .channel("jobs-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "jobs" },
        (payload) => {
          const newJob = payload.new as Job;
          if (payload.eventType === "DELETE") {
            setJobs((current) => current.filter((j) => j.id !== newJob.id));
          } else if (payload.eventType === "INSERT") {
            setJobs((current) => [newJob, ...current]);
          } else {
            setJobs((current) =>
              current.map((j) => (j.id === newJob.id ? newJob : j))
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-primary mb-6">
              Karir di CV Modern Jaya Baru
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Bergabunglah dengan tim kami yang profesional dan berpengalaman
              dalam bidang konstruksi dan proyek bangunan.
            </p>
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-primary mb-4">
              Lowongan Pekerjaan
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Temukan posisi yang sesuai dengan keahlian dan minat Anda di
              CV Modern Jaya Baru.
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-4" />
              <p className="text-gray-600">Memuat data lowongan...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12 text-red-500">
              <p>Gagal memuat data lowongan: {error}</p>
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Saat ini tidak ada lowongan pekerjaan yang tersedia.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job) => (
                <JobCard
                  key={job.id}
                  title={job.title}
                  department={job.department}
                  type={job.type}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Career Application Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 border border-orange-300 text-orange-700 text-xs font-bold uppercase tracking-wider mb-4">
              <UserPlus className="w-3.5 h-3.5" /> Gabung Bersama Kami
            </div>
            <h2 className="text-4xl font-bold tracking-tight text-primary mb-4">
              Tidak Ada Posisi yang Cocok?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              Kami selalu mencari talenta baru yang berdedikasi. Kirimkan lamaran
              spontan Anda dan kami akan meninjau untuk kesempatan di masa depan.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {/* Main CTA Card */}
            <div className="bg-gradient-to-r from-orange-600 to-amber-600 rounded-3xl p-8 md:p-12 text-white shadow-xl">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                <div className="text-center md:text-left">
                  <h3 className="text-2xl md:text-3xl font-black mb-4">
                    Kirim Lamaran Spontan
                  </h3>
                  <p className="text-orange-100 text-lg mb-6 max-w-md mx-auto md:mx-0">
                    Isi formulir lamaran kami melalui Google Form. Tim HRD kami akan
                    meninjau profil Anda dan menghubungi jika ada posisi yang sesuai.
                  </p>
                  <a
                    href={GOOGLE_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-white text-orange-600 font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:bg-orange-50 transition-all duration-300 transform hover:-translate-y-0.5"
                  >
                    <Send className="w-5 h-5" />
                    <span className="text-base">Buka Formulir Lamaran</span>
                  </a>
                </div>
                <div className="hidden md:block w-48 h-48">
                  <div className="w-full h-full bg-white/20 rounded-2xl flex items-center justify-center">
                    <UserPlus className="w-24 h-24 text-white/30" />
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 text-center hover:border-orange-300 hover:shadow-md transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Proses Cepat</h4>
                <p className="text-gray-600 text-sm">
                  Lamaran ditinjau dalam 1-2 hari kerja oleh tim HRD kami
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 text-center hover:border-orange-300 hover:shadow-md transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Peluang Luas</h4>
                <p className="text-gray-600 text-sm">
                  Dipertimbangkan untuk berbagai posisi sesuai keahlian Anda
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 text-center hover:border-orange-300 hover:shadow-md transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mx-auto mb-4">
                  <UserPlus className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Talent Pool</h4>
                <p className="text-gray-600 text-sm">
                  Data tersimpan untuk lowongan masa depan yang sesuai
                </p>
              </div>
            </div>

            {/* Info Box */}
            <div className="mt-12 p-6 rounded-2xl bg-orange-50 border border-orange-200">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-orange-800 mb-2">Informasi Penting</h4>
                  <ul className="text-sm text-orange-700 space-y-1">
                    <li className="flex items-start gap-2">
                      <span className="flex-shrink-0">•</span>
                      Pastikan data kontak (email & telepon) aktif dan dapat dihubungi
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="flex-shrink-0">•</span>
                      Lampirkan CV terbaru dan portofolio (jika ada) di formulir
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="flex-shrink-0">•</span>
                      Kami akan menghubungi hanya kandidat yang memenuhi kualifikasi
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="flex-shrink-0">•</span>
                      Data lamaran disimpan rahasia sesuai kebijakan privasi kami
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Karir;