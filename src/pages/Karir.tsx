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
    </Layout>
  );
};

export default Karir;