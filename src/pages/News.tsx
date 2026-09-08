import { Layout } from "@/components/layout/Layout";
import { NewsCard } from "@/components/shared/NewsCard";

const News = () => {
  const news = [
    {
      title: "Corporia Raih Penghargaan Inovasi Digital 2024",
      excerpt: "Kami bangga menerima penghargaan Inovasi Digital Terbaik dari Asosiasi Teknologi Indonesia...",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
      date: "15 Januari 2024",
      category: "Penghargaan",
    },
    {
      title: "Peluncuran Platform AI Kami untuk Otomatisasi Bisnis",
      excerpt: "Platform baru kami membantu perusahaan meningkatkan efisiensi hingga 40% dengan teknologi AI...",
      image: "https://images.unsplash.com/photo-1551288068-bcc23a481d39?w=800&q=80",
      date: "3 Januari 2024",
      category: "Produk",
    },
    {
      title: "Corporia Bermitra dengan Startup Fintech Terkemuka",
      excerpt: "Kerjasama strategis dengan FinTech Global untuk pengembangan solusi pembayaran digital...",
      image: "https://images.unsplash.com/photo-1512947111624-0ea116735cd9?w=800&q=80",
      date: "28 Desember 2023",
      category: "Kemitraan",
    },
    {
      title: "Tim Kami Peserta Konferensi Teknologi Internasional",
      excerpt: "Tim engineering kami mengikuti konferensi teknologi terkemuka di Singapura untuk berbagi pengalaman...",
      image: "https://images.unsplash.com/photo-1467232432377-f761d56006ab?w=800&q=80",
      date: "15 Desember 2023",
      category: "Tim",
    },
    {
      title: "Corporia Perluas Pasan ke Pasar Asia Tenggara",
      excerpt: "Kami membuka kantor baru di Thailand dan Vietnam untuk mendukung pertumbuhan regional...",
      image: "https://images.unsplash.com/photo-1581092921461-eab443f4c3e3?w=800&q=80",
      date: "10 Desember 2023",
      category: "Ekspansi",
    },
    {
      title: "Update Keamanan Sistem untuk Perlindungan Data Klien",
      excerpt: "Kami merilis pembaruan keamanan terbaru untuk memastikan semua data klien dilindungi dengan baik...",
      image: "https://images.unsplash.com/photo-1576091010609-90a89d3b5b60?w=800&q=80",
      date: "5 Desember 2023",
      category: "Keamanan",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-primary mb-6">
              Berita & Artikel
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Ikuti perkembangan terbaru dari Corporia, mulai dari inovasi
              produk hingga pencapaian tim kami.
            </p>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((item, index) => (
              <NewsCard
                key={index}
                title={item.title}
                excerpt={item.excerpt}
                image={item.image}
                date={item.date}
                category={item.category}
              />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default News;