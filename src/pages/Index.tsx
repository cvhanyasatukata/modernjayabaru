import { Hero } from "@/components/layout/Hero";
import { FeatureCard } from "@/components/shared/FeatureCard";
import { Layout } from "@/components/layout/Layout";
import { cn } from "@/lib/utils";

const Home = () => {
  return (
    <Layout>
      <Hero />

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <div className="rounded-xl bg-white p-6 text-center shadow-sm hover:shadow-md transition-all duration-300">
              <div className="text-4xl font-bold text-primary mb-2">150+</div>
              <div className="text-gray-600 text-sm">Proyek Terkumpul</div>
            </div>
            <div className="rounded-xl bg-white p-6 text-center shadow-sm hover:shadow-md transition-all duration-300">
              <div className="text-4xl font-bold text-primary mb-2">10+</div>
              <div className="text-gray-600 text-sm">Tahun Pengalaman</div>
            </div>
            <div className="rounded-xl bg-white p-6 text-center shadow-sm hover:shadow-md transition-all duration-300">
              <div className="text-4xl font-bold text-primary mb-2 ">50+</div>
              <div className="text-gray-600 text-sm">Karyawan Terbaik</div>
            </div>
            <div className="rounded-xl bg-white p-6 text-center shadow-sm hover:shadow-md transition-all duration-300">
              <div className="text-4xl font-bold text-primary mb-2">98%</div>
              <div className="text-gray-600 text-sm">Kepuasan Pelanggan</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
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
              title="Desain UI/UX"
              description="Membuat pengalaman pengguna yang intuitif dan menarik dengan desain modern yang fokus pada kebutuhan pengguna."
            />
            <FeatureCard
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
              title="Pengembangan Web"
              description="Membangun website dan aplikasi web modern, responsif, dan performa tinggi dengan teknologi terbaru."
            />
            <FeatureCard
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
              title="Pemasaran Digital"
              description="Mendorong pertumbuhan bisnis melalui strategi pemasaran digital yang efektif dan hasil yang terukur."
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-primary mb-6">
                Perusahaan Kami
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Sejak berdiri pada 2015, Corporia telah menjadi mitra teknologi terpercaya
                bagi berbagai perusahaan di berbagai industri. Kami berkomitmen untuk
                menyediakan solusi digital yang inovatif dan berkualitas tinggi.
              </p>
              <ul className="space-y-3 text-gray-600 text-sm">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary flex-shrink-0 mt-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                  <span>10+ Tahun Pengalaman</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary flex-shrink-0 mt-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                  <span>150+ Proyek Terkumpul</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary flex-shrink-0 mt-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                  <span>50+ Karyawan Terampil</span>
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-transparent">
                <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                  alt="Modern office interior"
                  className="relative w-full h-64 rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-primary/10 to-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-primary mb-4">
            Siap Memulai Proyek Bersama Kami?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Tim kami siap membantu Anda menciptakan solusi digital yang
            mengubah bisnis Anda. Hubungi kami untuk konsultasi gratis.
          </p>
          <a
            href="#kontak"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-8 py-4 text-lg font-medium text-white hover:bg-primary/90 transition-colors"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2L15 5h-1.37l-3.05 3.33L9 18h5.86l-1.22-2.06L3.74 7H1c-1.1 0-2 .9-2 2v10c0 1.1.89 2 2 2h2v2h10v-2h2v-2h-5.86l-1.06 1.83L15 23H9l-3.34-3.66H5c-1.1 0-2-.9-2 2V10h-2V7c0-1.1.89-2 2-2h1.37l3.05-3.33L12 2z" />
            </svg>
            Kirim Pesan
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default Home;