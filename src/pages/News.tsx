import { Layout } from "@/components/layout/Layout";

const News = () => {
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

      {/* News Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">Berita belum tersedia. Silakan cek kembali nanti.</p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default News;