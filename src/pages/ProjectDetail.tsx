import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { supabase } from "@/integrations/supabase/client";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Tag,
  Image as ImageIcon,
  FileText,
  Building2,
  Hospital,
  School,
  Home,
  Wrench,
  Hammer,
  Shield,
  Truck,
  Paintbrush,
  Compass,
  RefreshCw,
} from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  image: string;
  description: string;
  created_at: string;
  updated_at: string;
}

const getIconForCategory = (category: string) => {
  switch (category) {
    case "Kesehatan":
      return <Hospital className="w-6 h-6 text-orange-500" />;
    case "Pendidikan":
      return <School className="w-6 h-6 text-orange-500" />;
    case "General Contractor":
      return <Building2 className="w-6 h-6 text-orange-500" />;
    case "Perumahan":
      return <Home className="w-6 h-6 text-orange-500" />;
    case "Pengecatan Eksterior":
      return <Paintbrush className="w-6 h-6 text-orange-500" />;
    case "Renovasi":
      return <Wrench className="w-6 h-6 text-orange-500" />;
    case "Leveransier":
      return <Truck className="w-6 h-6 text-orange-500" />;
    default:
      return <Compass className="w-6 h-6 text-orange-500" />;
  }
};

const formatDate = (dateString: string) => {
  try {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return dateString;
  }
};

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchProject = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("projects")
          .select("*")
          .eq("id", id)
          .single();

        if (error) throw error;
        if (data) {
          console.log("[ProjectDetail] Fetched project:", data.title);
          setProject(data as Project);
        }
      } catch (err) {
        console.error("[ProjectDetail] Error fetching project:", err);
        setError(err instanceof Error ? err.message : "Gagal memuat proyek");
      } finally {
        setLoading(false);
      }
    };

    fetchProject();

    // Real-time subscription for this specific project
    const channel = supabase
      .channel(`project-detail-${id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "projects",
          filter: `id=eq.${id}`,
        },
        (payload) => {
          console.log("[ProjectDetail] Realtime event:", payload.eventType, payload.new);
          if (payload.eventType === "DELETE") {
            setProject(null);
            setError("Proyek telah dihapus");
          } else if (payload.new) {
            setProject(payload.new as Project);
            setError(null);
          }
        }
      )
      .subscribe((status) => {
        console.log("[ProjectDetail] Realtime subscription status:", status);
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [id]);

  const handleImageError = () => {
    setImageError(true);
  };

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <RefreshCw className="w-8 h-8 animate-spin text-orange-500 mx-auto mb-4" />
            <p className="text-slate-600">Memuat detail proyek...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (error || !project) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center px-6">
            <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Proyek Tidak Ditemukan</h2>
            <p className="text-slate-500 mb-6">{error || "Proyek tidak tersedia atau telah dihapus"}</p>
            <Link
              to="/proyek"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Daftar Proyek
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Breadcrumb & Back Button */}
      <section className="py-6 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4">
            <Link
              to="/proyek"
              className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Proyek
            </Link>
            <span className="text-slate-400">/</span>
            <span className="font-medium text-slate-900 truncate max-w-md">{project.title}</span>
          </div>
        </div>
      </section>

      {/* Project Hero Image */}
      <section className="relative">
        <div className="relative h-[500px] md:h-[600px] overflow-hidden">
          {project.image && !imageError ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              onError={handleImageError}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center">
              <div className="w-32 h-32 rounded-2xl bg-white/80 border border-orange-200 flex items-center justify-center shadow-lg">
                {getIconForCategory(project.category)}
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="max-w-7xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
                {getIconForCategory(project.category)}
                <span className="text-white font-semibold text-sm">{project.category}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-2">{project.title}</h1>
              <div className="flex flex-wrap items-center gap-6 text-white/90 text-sm">
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {project.location}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {project.year}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Deskripsi Proyek</h2>
                <div className="prose prose-slate max-w-none">
                  <p className="text-slate-600 leading-relaxed whitespace-pre-line">{project.description}</p>
                </div>
              </div>

              {/* Additional Info */}
              <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-gray-200">
                <div className="space-y-4">
                  <h3 className="font-semibold text-slate-900">Informasi Proyek</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Tag className="w-5 h-5 text-orange-500 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-slate-500">Kategori</p>
                        <p className="font-medium text-slate-900">{project.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-slate-500">Lokasi</p>
                        <p className="font-medium text-slate-900">{project.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Calendar className="w-5 h-5 text-orange-500 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-slate-500">Tahun</p>
                        <p className="font-medium text-slate-900">{project.year}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-slate-900">Timeline</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-5 h-5 text-orange-500 flex-shrink-0">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Dibuat</p>
                        <p className="font-medium text-slate-900">{formatDate(project.created_at)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-5 h-5 text-orange-500 flex-shrink-0">
                        <RefreshCw className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Diperbarui</p>
                        <p className="font-medium text-slate-900">{formatDate(project.updated_at)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar - Image Gallery / Info Card */}
            <div className="space-y-6">
              {/* Project Image Card */}
              <div className="sticky top-24">
                <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                  <div className="aspect-video relative overflow-hidden">
                    {project.image && !imageError ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                        onError={handleImageError}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center">
                        <div className="w-24 h-24 rounded-2xl bg-white/80 border border-orange-200 flex items-center justify-center shadow-lg">
                          {getIconForCategory(project.category)}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-slate-900 mb-4">Gambar Proyek</h3>
                    <p className="text-sm text-slate-500">
                      {project.image
                        ? !imageError
                          ? "Gambar proyek berhasil dimuat"
                          : "Gambar tidak dapat ditampilkan (format tidak didukung)"
                        : "Belum ada gambar untuk proyek ini"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 via-amber-600 to-red-600 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Tertarik dengan Proyek Serupa?</h2>
          <p className="text-orange-100 text-lg mb-8 max-w-2xl mx-auto">
            Hubungi tim CV Modern Jaya Baru untuk konsultasi pembangunan, renovasi, atau pengecatan gedung Anda.
          </p>
          <Link
            to="/kontak"
            className="inline-flex items-center gap-2 bg-white text-orange-600 hover:bg-orange-50 font-bold px-8 py-4 rounded-xl text-lg transition-all shadow-lg"
          >
            Hubungi Kami
            <ArrowLeft className="w-5 h-5 rotate-180" />
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default ProjectDetail;