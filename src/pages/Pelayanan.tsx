import { Layout } from "@/components/layout/Layout";
import { ServiceCard } from "@/components/shared/ServiceCard";

const Pelayanan = () => {
  const services = [
    {
      title: "Desain UI/UX",
      description: "Membuat pengalaman pengguna yang intuitif dan menarik dengan desain modern.",
      features: [
        "User Research & Analisis",
        "Wireframing & Prototyping",
        "Desain Responsif",
        "User Testing",
      ],
      price: "Mulai dari Rp 15.000.000",
      popular: true,
    },
    {
      title: "Pengembangan Web",
      description: "Membangun website dan aplikasi web modern, responsif, dan performa tinggi.",
      features: [
        "Frontend Development",
        "Backend Development",
        "API Integration",
        "Performance Optimization",
      ],
      price: "Mulai dari Rp 25.000.000",
    },
    {
      title: "Pemasaran Digital",
      description: "Mendorong pertumbuhan bisnis melalui strategi pemasaran digital yang efektif.",
      features: [
        "SEO & Content Marketing",
        "Social Media Management",
        "PPC Advertising",
        "Analytics & Reporting",
      ],
      price: "Mulai dari Rp 10.000.000",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-primary mb-6">
              Pelayanan Kami
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Kami menawarkan berbagai layanan yang dirancang untuk membantu
              perusahaan Anda mencapai tujuan bisnis di era digital.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={
                  <svg
                    className="w-6 h-6 text-primary"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2L15 5h-1.37l-3.05 3.33L9 18h5.86l-1.22-2.06L3.74 7H1c-1.1 0-2 .9-2 2v10c0 1.1.89 2 2 2h2v2h10v-2h2v-2h-5.86l-1.06 1.83L15 23H9l-3.34-3.66H5c-1.1 0-2-.9-2 2V10h-2V7c0-1.1.89-2 2-2h1.37l3.05-3.33L12 2z" />
                  </svg>
                }
                title={service.title}
                description={service.description}
                features={service.features}
                price={service.price}
                popular={service.popular}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-primary mb-4">
              Proses Kerja Kami
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kami mengikuti proses yang terstruktur untuk memastikan hasil
              yang optimal dan kepuasan klien.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Diskusi</h3>
              <p className="text-sm text-gray-600">
                Kami mendiskusikan kebutuhan dan tujuan proyek Anda.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Perencanaan</h3>
              <p className="text-sm text-gray-600">
                Kami merancang rencana dan timeline proyek secara detail.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Eksekusi</h3>
              <p className="text-sm text-gray-600">
                Tim kami mengerjakan proyek dengan standar kualitas tinggi.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4">
                <span className="text-2xl font-bold">4</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Review</h3>
              <p className="text-sm text-gray-600">
                Kami melakukan review dan peluncuran proyek Anda.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Pelayanan;