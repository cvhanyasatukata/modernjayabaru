import { cn } from "@/lib/utils";

export const Hero = () => {
  return (
    <section className="relative min-h-[600px] bg-gradient-to-b from-primary/5 to-transparent">
      {/* Background pattern/shape */}
      <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
            </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary/10 text-primary text-sm mb-8">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.21L7 14.14 2 9.27l6.91-1.02L12 2z" />
          </svg>
          Perusahaan Terpercaya
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-primary mb-6">
          Solusi Digital<br />
          Modern untuk Perusahaan
        </h1>

        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl">
          Kami menyediakan solusi digital lengkap untuk membantu perusahaan modern
          mencapai tujuan bisnis dengan teknologi yang inovatif dan terpercaya.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <a href="#perusahaan" className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-lg font-medium text-white hover:bg-primary/90 transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2L15 5h-1.37l-3.05 3.33L9 18h5.86l-1.22-2.06L3.74 7H1c-1.1 0-2 .9-2 2v10c0 1.1.89 2 2 2h2v2h10v-2h2v-2h-5.86l-1.06 1.83L15 23H9l-3.34-3.66H5c-1.1 0-2-.9-2-2V10h-2V7c0-1.1.89-2 2-2h1.37l3.05-3.33L12 2z" />
            </svg>
            Baca Selengkapnya
          </a>
          <a href="#layanan" className="inline-flex items-center gap-2 rounded-md border border-primary px-6 py-3 text-lg font-medium text-primary hover:bg-primary/10 transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2L15 5h-1.37l-3.05 3.33L9 18h5.86l-1.22-2.06L3.74 7H1c-1.1 0-2 .9-2 2v10c0 1.1.89 2 2 2h2v2h10v-2h2v-2h-5.86l-1.06 1.83L15 23H9l-3.34-3.66H5c-1.1 0-2-.9-2 2V10h-2V7c0-1.1.89-2 2-2h1.37l3.05-3.33L12 2z" />
            </svg>
            Layanan Kami
          </a>
        </div>
      </div>
    </section>
  );
};