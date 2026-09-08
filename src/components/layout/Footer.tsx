export const Footer = () => {
  return (
    <footer className="border-t border-gray-200 py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-primary"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.21L7 14.14 2 9.27l6.91-1.02L12 2z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-primary">Corporia</span>
            </div>
            <p className="text-gray-600 text-sm">
              Solusi digital modern untuk perusahaan yang mengharuskan profesionalisme dan inovasi.
            </p>
          </div>

          <div>
            <h4 className="font-medium mb-4">Navigasi</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Perusahaan
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Proyek
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Pelayanan
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">Kontak</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a href="mailto:info@corporia.com" className="hover:text-primary transition-colors">
                  info@corporia.com
                </a>
              </li>
              <li>
                <a href="tel:+628123456789" className="hover:text-primary transition-colors">
                  +62 812 345 6789
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">Media Sosial</h4>
            <div className="flex gap-3">
              <button className="p-2 rounded-full hover:bg-primary/10 transition-colors" aria-label="Twitter">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M18.244 5.253l-2.124 1.577a.4.4 0 0 0 .09.358l1.147 2.175a.4.4 0 0 0 .338.21l1.86 -.62c.528-.175.528-.55 0-.725l-1.86-.62a.4.4 0 0 0-.338-.21l-1.146 2.175a.4.4 0 0 0 .094.357l2.123 1.576a1.2.1 0 0 0 .776 1.228l-2.068 1.87a1.2.1 0 0 1-1.23 0l-2.069-1.866 1.527-2.368a.4.4 0 0 0-.15-.303l-1.878.558a.4.4 0 0 0-.026.327l-1.878-.556a.4.4 0 0 0-.362 0l-1.879.555a.4.4 0 0 0-.026.326l-1.879-.555a.4.4 0 0 0-.362 0l-1.879-.555a.4.4 0 0 0-.026.326l-1.147 2.175a.4.4 0 0 0 .093.358l-2.124 1.577a1.2.1 0 0 1-.777 1.228l2.069 1.866L12 14.2l-3.756-3.586 1.528-2.368a.4.4 0 0 0-.15-.303l1.878-.558a.4.4 0 0 0-.026-.327l1.878.556a.4.4 0 0 0 .362 0l1.878-.556a.4.4 0 0 0 .026-.326l1.146-2.175a.4.4 0 0 0-.093-.358l2.124-1.577z" />
                </svg>
              </button>
              <button className="p-2 rounded-full hover:bg-primary/10 transition-colors" aria-label="LinkedIn">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.447 6.012l-1.858 1.858a.7.7 0 0 0 .111 1.06.7.7 0 0 0 .888.5 M0 12a12 12 0 1 1 21.996 0A12.012 12.012 0 0 1 0 12zm5.61 2.216l-1.339 5.785a.7.7 0 0 0 .53 1.035.7.7 0 0 0 .868-.16l2.188-4.008a.7.7 0 0 0-.172-.992L10.72 7.06a.7.7 0 0 0-.53-.677L5.13 3.162a.7.7 0 0 0-.868.16l2.189 4.008a.7.7 0 0 0 .53 1.035z" />
                </svg>
              </button>
              <button className="p-2 rounded-full hover:bg-primary/10 transition-colors" aria-label="Instagram">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2.163c2.781 0 5.067 2.17 5.067 5.067 0 1.472-.503 2.893-1.338 4.095.093.17.156.31.23.453 9.817-6.188 10.477-9.626 11.918-4.65 2.916-5.855 4.375-6.193 8.393-.133.176-.27.351-.41.52a7.068 7.068 0 0 0-.161.441 7.079 7.079 0 0 0 .441.161 7.07 7.07 0 0 0 8.393-6.193 9.82 9.82 0 0 0-4.65-9.626C14.999 7.354 12.713 2.163 12 2.163zm0 5.838a6.162 6.162 0 1 0 0 12.325 6.162 6.162 0 0 0 0-12.325z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <p>2024 Corporia. Hak cipta dilindungi.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-primary transition-colors">Privasi</a>
          </div>
        </div>
      </div>
    </footer>
  );
};