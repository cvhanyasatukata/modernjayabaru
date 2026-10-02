import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { supabase } from "@/integrations/supabase/client";
import {
  Hospital,
  School,
  Building2,
  Home,
  Wrench,
  Hammer,
  Shield,
  Truck,
  Paintbrush,
  Compass,
  FileText,
  MapPin,
} from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  image: string;
  description: string;
}

const getIconForCategory = (category: string) => {
  switch (category) {
    case "Kesehatan":
      return <Hospital className="w-10 h-10 text-orange-500" />;
    case "Pendidikan":
      return <School className="w-10 h-10 text-orange-500" />;
    case "General Contractor":
      return <Building2 className="w-10 h-10 text-orange-500" />;
    case "Perumahan":
      return <Home className="w-10 h-10 text-orange-500" />;
    case "Pengecatan Eksterior":
      return <Paintbrush className="w-10 h-10 text-orange-500" />;
    case "Renovasi":
      return <Wrench className="w-10 h-10 text-orange-500" />;
    case "Leveransier":
      return <Truck className="w-10 h-10 text-orange-500" />;
    default:
      return <Compass className="w-10 h-10 text-orange-500" />;
  }
};

const Proyek = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data, error } = await supabase.from("projects").select("*").order("created_at");
        if (error) throw error;
        if (data) {
          console.log("[Proyek] Fetched projects:", data.length, data.map(p => ({ title: p.title, imageType: p.image?.substring(0, 30) })));
          setProjects(data);
        }
      } catch (error) {
        console.error("[Proyek] Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    const channel = supabase
      .channel("projects-realtime-public")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "projects" },
        (payload) => {
          console.log("[Proyek] Realtime event:", payload.eventType, payload.new);
          const newProject = payload.new as Project;
          if (payload.eventType === "DELETE") {
            setProjects((current) => current.filter((p) => p.id !== newProject.id));
          } else if (payload.eventType === "INSERT") {
            setProjects((current) => [newProject, ...current]);
          } else {
            setProjects((current) =>
              current.map((p) => (p.id === newProject.id ? newProject : p))
            );
          }
        }
      )
      .subscribe((status) => {
        console.log("[Proyek] Realtime subscription status:", status);
      });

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
              Proyek Kami
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Kami banggakan portofolio proyek kami yang telah membantu berbagai
              perusahaan mencapai transformasi digital yang sukses.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-full text-center text-gray-500 py-12">
                Memuat proyek...
              </div>
            ) : projects.length === 0 ? (
              <div className="col-span-full text-center text-gray-500 py-12">
                Belum ada proyek tersedia.
              </div>
            ) : (
              projects.map((project) => (
                              <Link
                                key={project.id}
                                to={`/proyek/${project.id}`}
                                className="hover:no-underline"
                              >
                                <ProjectCard
                                  title={project.title}
                                  category={project.category}
                                  description={project.description}
                                  image={project.image}
                                  year={project.year}
                                  icon={getIconForCategory(project.category)}
                                />
                              </Link>
                            ))
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Proyek;