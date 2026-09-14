import { Layout } from "@/components/layout/Layout";
import { JobCard } from "@/components/shared/JobCard";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";

const Karir = () => {
  const [jobs, setJobs] = useState([]);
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
        setJobs(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        console.error("Error fetching jobs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Define job categories with proper mapping
  const jobCategories = [
    {
      key: "management",
      title: "Manajemen & Supervisi",
      icon: "🏢",
      color: "bg-blue-50 text-blue-700",
      jobs: ["Project Manager", "Site Manager", "Supervisor Lapangan"]
    },
    {
      key: "technical",
      title: "Teknis & Konstruksi",
      icon: "🔧",
      color: "bg-gray-50 text-gray-700",
      jobs: ["Drafter / Juru Gambar", "Teknisi Listrik", "Mekanik Alat Berat", "Operator Alat Berat", "Tukang Batu", "Estimator / Quantity Surveyor"]
    },
    {
      key: "quality",
      title: "Keselamatan & Kualitas",
      icon: "🛡️",
      color: "bg-green-50 text-green-700",
      jobs: ["HSE Officer", "Quality Control (QC)"]
    },
    {
      key: "support",
      title: "Dukungan & Administrasi",
      icon: "📋",
      color: "bg-orange-50 text-orange-700",
      jobs: ["Admin Proyek", "Staff Finance", "Staff Logistik", "Driver / Sopir"]
    },
    {
      key: "business",
      title: "Pengembangan Bisnis",
      icon: "📈",
      color: "bg-purple-50 text-purple-700",
      jobs: ["Marketing & Business Development", "Program Magang", "Security Proyek"]
    }
  ];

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
              Bergabunglah dengan tim kami yang profesional dan berpengalaman dalam
              bidang konstruksi dan proyek bangunan.
            </p>
          </div>
        </div>
      </section>

      {/* Visi & Misi Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold tracking-tight text-primary mb-6">
                Visi & Misi Perusahaan
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                CV Modern Jaya Baru berkomitmen untuk memberikan layanan konstruksi
                berkualitas tinggi dengan standar keselamatan, kesehatan, dan lingkungan
                yang baik.
              </p>
              <ul className="space-y-3 text-gray-600 text-sm">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary flex-shrink-0 mt-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                  <span>Proyek berkualitas dengan standar internasional</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary flex-shrink-0 mt-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                  <span>Tim profesional dan berpengalaman</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary flex-shrink-0 mt-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                  <span>Komitmen pada keselamatan dan lingkungan</span>
                </li>
              </ul>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1581091856441-26454e449e4e?w=800&q=80"
                alt="Construction site"
                className="w-full h-64 rounded-2xl object-cover shadow-lg"
              />
            </div>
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
              Kami menawarkan lingkungan kerja yang profesional dengan peluang
              pengembangan karier yang baik.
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
              Temukan posisi yang sesuai dengan keahlian dan minat Anda di
              CV Modern Jaya Baru.
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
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
              {jobCategories.map((category) => {
                const categoryJobs = jobs.filter(job => category.jobs.includes(job.title));
                if (categoryJobs.length === 0) return null;
                
                return (
                  <div key={category.key}>
                    <div className="flex items-center gap-4 mb-8">
                      <div className={`w-12 h-12 rounded-lg ${category.color} flex items-center justify-center text-xl`}
                           aria-hidden="true">
                        {category.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-primary">{category.title}</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {categoryJobs.map((job) => (
                        <JobCard
                          key={job.id}
                          title={job.title}
                          department={job.department}
                          location={job.location}
                          type={job.type}
                          description="Belum tersedia"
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