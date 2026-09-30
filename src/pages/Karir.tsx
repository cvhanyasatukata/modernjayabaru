import { Layout } from "@/components/layout/Layout";
import { JobCard } from "@/components/shared/JobCard";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { Briefcase, Loader2 } from "lucide-react";

interface Job {
  id: string;
  title: string;
  department: string;
  type: string;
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

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-primary mb-4">
              Manfaat Bergabung
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kami menawarkan lingkungan kerja yang profesional dengan
              peluang pengembangan karier yang baik.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8-3.59 8-8 8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Gaji Kompetitif</h3>
              <p className="text-gray-600 text-sm">
                Penghasilan yang sesuai dengan kemampuan dan pengalaman Anda.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2L15 5h-1.37l-3.05 3.33L9 18h5.86l-1.22-2.06L3.74 7H1c-1.1 0-2 .9-2 2v10c0 1.1.89 2 2 2h2v2h10v-2h2v-2h-5.86l-1.06 1.83L15 23H9l-3.34-3.66H5c-1.1 0-2-.9-2 2V10h-2V7c0-1.1.89-2 2-2h1.37l3.05-3.33L12 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Pelatihan & Sertifikasi</h3>
              <p className="text-gray-600 text-sm">
                Pelatihan berkala dan sertifikasi untuk pengembangan kemampuan teknis.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8-3.59 8-8 8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Asuransi Kesehatan</h3>
              <p className="text-gray-600 text-sm">
                Asuransi kesehatan untuk karyawan dan keluarga.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-primary mb-4">
              Lowongan Pekerjaan
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Temukan posisi yang sesuai dengan keahlian dan minat Anda di CV Modern Jaya Baru.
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
            <div className="space-y-12">
              {Object.entries(groupedJobs).map(([dept, deptJobs]) => {
                const label = departmentLabels[dept] || dept;
                const icon = departmentIcons[dept] || "💼";

                return (
                  <div key={dept}>
                    <div className="flex items-center gap-4 mb-8">
                      <div className={`w-12 h-12 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center text-xl`}>
                        {icon}
                      </div>
                      <h3 className="text-2xl font-bold text-primary">{label}</h3>
                      <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                        {deptJobs.length} lowongan
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                          {deptJobs.map((job) => (
                                            <JobCard
                                              key={job.id}
                                              title={job.title}
                                              department={job.department}
                                              type={job.type}
                                              description="Klik untuk detail lowongan"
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