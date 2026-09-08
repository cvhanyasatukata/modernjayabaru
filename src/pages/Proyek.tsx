import { Layout } from "@/components/layout/Layout";
import { ProjectCard } from "@/components/shared/ProjectCard";

const Proyek = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      category: "E-Commerce",
      description: "Platform e-commerce lengkap dengan sistem pembayaran terintegrasi dan manajemen inventori.",
      image: "https://images.unsplash.com/photo-1508921340878-ba53e1f027d9?w=800&q=80",
      year: "2024",
    },
    {
      title: "Dashboard Analytics",
      category: "Data Analytics",
      description: "Dashboard interaktif untuk visualisasi data bisnis dengan berbagai metrik kinerja.",
      image: "https://images.unsplash.com/photo-1551288068-bcc23a481d39?w=800&q=80",
      year: "2023",
    },
    {
      title: "Mobile Banking App",
      category: "FinTech",
      description: "Aplikasi mobile banking dengan autentikasi biometrik dan fitur keamanan tingkat tinggi.",
      image: "https://images.unsplash.com/photo-1512947111624-0ea116735cd9?w=800&q=80",
      year: "2023",
    },
    {
      title: "Corporate Website",
      category: "Web Design",
      description: "Desain website corporate modern dengan fokus pada pengalaman pengguna yang optimal.",
      image: "https://images.unsplash.com/photo-1467232432377-f761d56006ab?w=800&q=80",
      year: "2022",
    },
    {
      title: "Supply Chain System",
      category: "Enterprise",
      description: "Sistem manajemen rantai pasok yang terintegrasi dengan IoT untuk pelacakan real-time.",
      image: "https://images.unsplash.com/photo-1581092921461-eab443f4c3e3?w=800&q=80",
      year: "2022",
    },
    {
      title: "Healthcare Portal",
      category: "Healthcare",
      description: "Portal kesehatan pasien yang aman dengan rekam medis digital dan janji temu online.",
      image: "https://images.unsplash.com/photo-1576091010609-90a89d3b5b60?w=800&q=80",
      year: "2021",
    },
  ];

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
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                category={project.category}
                description={project.description}
                image={project.image}
                year={project.year}
              />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Proyek;