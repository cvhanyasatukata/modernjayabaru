import { Layout } from "@/components/layout/Layout";
import { JobCard } from "@/components/shared/JobCard";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { Briefcase, Loader2, MapPin, Clock, Users } from "lucide-react";

interface Job {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  description: string;
  created_at: string;
}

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

  // Group jobs by department dynamically
  const groupedJobs = jobs.reduce<Record<string, Job[]>>((acc, job) => {
    const dept = job.department || "Lainnya";
    if (!acc[dept]) acc[dept] = [];
    acc[dept].push(job);
    return acc;
  }, {});

  const departmentLabels: Record<string, string> = {
    Manajemen: "Manajemen & Supervisi",
    "Manajemen Proyek": "Manajemen Proyek",
    Teknik: "Teknis & Konstruksi",
    Keuangan: "Keuangan & Administrasi",
    Keselamatan: "Keselamatan & Kualitas",
    "Jaminan Mutu": "Keselamatan & Kualitas",
    Administrasi: "Dukungan & Administrasi",
    Pemasaran: "Pengembangan Bisnis",
    Logistik: "Dukungan & Administrasi",
    Operasional: "Operasional & Teknis",
    Konstruksi: "Konstruksi & Teknis",
    Supervisi: "Manajemen & Supervisi",
    Maintenance: "Maintenance & Operasional",
    Pendidikan: "Pendidikan & Magang",
    Keamanan: "Keamanan & Keselamatan",
    Transportasi: "Transportasi & Logistik",
  };

  const departmentIcons: Record<string, string> = {
    Manajemen: "🏢",
    "Manajemen Proyek": "🏗️",
    Teknik: "🔧",
    Keuangan: "💰",
    Keselamatan: "🛡️",
    "Jaminan Mutu": "✅",
    Administrasi: "📋",
    Pemasaran: "📈",
    Logistik: "🚛",
    Operasional: "⚙️",
    Konstruksi: "🏗️",
    Supervisi: "👔",
    Maintenance: "🔧",
    Pendidikan: "🎓",
    Keamanan: "🔒",
    Transportasi: "🚗",
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-orange-50/70 via-white to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 border border-orange-300 text-orange-700 text-xs font-bold uppercase tracking-wider mb-4">
              <Briefcase className="w-4 h-4" /> Karir
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 mb-6">
              Karir di CV Modern Jaya Baru
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Bergabunglah dengan tim profesional kami yang berpengalaman
              dalam bidang konstruksi dan proyek bangunan. Wujudkan potensi
              terbaik Anda bersama kami.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-orange-500/20 border border-orange-400/30 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-orange-400" />
              </div>
              <h3 className="text-3xl font-black text-white">100+</h3>
              <p className="text-slate-400 text-sm mt-2">Karyawan Aktif</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="text-3xl font-black text-white">{jobs.length}</h3>
              <p className="text-slate-400 text-sm mt-2">Lowongan Tersedia</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-orange-500/20 border border-orange-400/30 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-orange-400" />
              </div>
              <h3 className="text-3xl font-black text-white">12+</h3>
              <p className="text-slate-400 text-sm mt-2">Tahun Pengalaman</p>
            </div>
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 border border-orange-300 text-orange-700 text-xs font-bold uppercase tracking-wider mb-4">
              Lowongan
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 mb-4">
              Posisi yang Tersedia
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Temukan posisi yang sesuai dengan keahlian dan minat Anda di CV Modern Jaya Baru.
            </p>
          </div>

          {loading ? (
            <div className="text-center py-16">
              <Loader2 className="w-8 h-8 animate-spin text-orange-500 mx-auto mb-4" />
              <p className="text-slate-600">Memuat data lowongan...</p>
            </div>
          ) : error ? (
            <div className="text-center py-16 text-red-500">
              <p>Gagal memuat data lowongan: {error}</p>
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-16 bg-orange-50 rounded-2xl border border-orange-200">
              <Briefcase className="w-12 h-12 text-orange-400 mx-auto mb-4" />
              <p className="text-slate-600 font-medium">
                Saat ini tidak ada lowongan pekerjaan yang tersedia.
              </p>
              <p className="text-slate-500 text-sm mt-2">
                Silakan cek kembali nanti atau hubungi kami untuk informasi lebih lanjut.
              </p>
            </div>
          ) : (
            <div className="space-y-12">
              {Object.entries(groupedJobs).map(([dept, deptJobs]) => {
                const label = departmentLabels[dept] || dept;
                const icon = departmentIcons[dept] || "💼";

                return (
                  <div key={dept}>
                    <div className="flex items-center gap-4 mb-8 pb-4 border-b border-slate-100">
                      <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center text-2xl">
                        {icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">{label}</h3>
                        <p className="text-sm text-slate-500">{deptJobs.length} lowongan tersedia</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {deptJobs.map((job) => (
                        <JobCard
                          key={job.id}
                          title={job.title}
                          department={job.department}
                          type={job.type}
                          location={job.location}
                          description={job.description}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Karir;