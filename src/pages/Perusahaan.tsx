import { Layout } from "@/components/layout/Layout";
import { FeatureCard } from "@/components/shared/FeatureCard";

const Perusahaan = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-primary mb-6">
              Tentang Perusahaan Kami
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Corporia adalah perusahaan solusi digital yang didirikan pada 2015.
              Kami berkomitmen untuk membantu perusahaan modern mencapai tujuan
              bisnis melalui teknologi yang inovatif dan berkelas dunia.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="rounded-xl p-8 bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2L15 5h-1.37l-3.05 3.33L9 18h5.86l-1.22-2.06L3.74 7H1c-1.1 0-2 .9-2 2v10c0 1.1.89 2 2 2h2v2h10v-2h2v-2h-5.86l-1.06 1.83L15 23H9l-3.34-3.66H5c-1.1 0-2-.9-2 2V10h-2V7c0-1.1.89-2 2-2h1.37l3.05-3.33L12 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Misi Kami</h3>
              <p className="text-gray-600">
                Menyediakan solusi digital yang inovatif, andal, dan berkelas
                untuk membantu klien kami mencapai keunggulan kompetitif di era
                digital. Kami selalu menempatkan kebutuhan klien di pusat
                setiap keputusan yang kami ambil.
              </p>
            </div>
            <div className="rounded-xl p-8 bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Visi Kami</h3>
              <p className="text-gray-600">
                Menjadi perusahaan solusi digital terkemuka yang menginspirasi
                inovasi dan transformasi digital di seluruh industri, dengan
                menggabungkan teknologi mutakhir dan pemahaman mendalam tentang
                kebutuhan bisnis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-primary mb-4">Nilai-Nilai Kami</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Nilai-nilai ini adalah fondasi dari segala sesuatu yang kami lakukan.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={
                <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.21L7 14.14 2 9.27l6.91-1.02L12 2z" />
                </svg>
              }
              title="Integritas"
              description="Kami bertindak dengan jujur, transparan, dan etis dalam setiap interaksi."
            />
            <FeatureCard
              icon={
                <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                </svg>
              }
              title="Inovasi"
              description="Kami terus mendorong batasan untuk menciptakan solusi yang menakjubkan."
            />
            <FeatureCard
              icon={
                <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2L15 5h-1.37l-3.05 3.33L9 18h5.86l-1.22-2.06L3.74 7H1c-1.1 0-2 .9-2 2v10c0 1.1.89 2 2 2h2v2h10v-2h2v-2h-5.86l-1.06 1.83L15 23H9l-3.34-3.66H5c-1.1 0-2-.9-2 2V10h-2V7c0-1.1.89-2 2-2h1.37l3.05-3.33L12 2z" />
                </svg>
              }
              title="Kolaborasi"
              description="Kami percaya pada kekuatan tim untuk mencapai hasil yang luar biasa."
            />
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-primary mb-4">
              Perjalanan Kami
            </h2>
            <p className="text-gray-600">
              Sejarah perusahaan kami yang telah membentuk masa kini.
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-px h-full w-px bg-gray-300" />
            <div className="space-y-12">
              <div className="relative flex items-center">
                <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-primary border-4 border-white" />
                <div className="ml-auto mr-12 md:mr-0 md:ml-0 md:w-1/2 md:pr-12">
                  <div className="md:text-right">
                    <span className="text-primary font-bold">2015</span>
                    <h3 className="text-lg font-semibold text-gray-900">Didirikan</h3>
                    <p className="text-gray-600 text-sm">
                      Corporia didirikan dengan visi menjadi pemimpin solusi digital.
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative flex items-center">
                <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-primary border-4 border-white" />
                <div className="ml-auto md:ml-0 md:w-1/2 md:pl-12">
                  <span className="text-primary font-bold">2018</span>
                  <h3 className="text-lg font-semibold text-gray-900">Ekspansi</h3>
                  <p className="text-gray-600 text-sm">
                    Memperluas jangkauan ke pasar internasional.
                  </p>
                </div>
              </div>
              <div className="relative flex items-center">
                <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-primary border-4 border-white" />
                <div className="ml-auto md:mr-0 md:ml-0 md:w-1/2 md:pr-12">
                  <div className="md:text-right">
                    <span className="text-primary font-bold">2021</span>
                    <h3 className="text-lg font-semibold text-gray-900">Inovasi</h3>
                    <p className="text-gray-600 text-sm">
                      Peluncuran platform AI kami untuk otomatisasi bisnis.
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative flex items-center">
                <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-primary border-4 border-white" />
                <div className="ml-auto md:ml-0 md:w-1/2 md:pl-12">
                  <span className="text-primary font-bold">2024</span>
                  <h3 className="text-lg font-semibold text-gray-900">Hari Ini</h3>
                  <p className="text-gray-600 text-sm">
                    Melayani lebih dari 150 klien di seluruh dunia.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Perusahaan;