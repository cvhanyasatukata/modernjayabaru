import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Perusahaan from "./pages/Perusahaan";
import Proyek from "./pages/Proyek";
import ProjectDetail from "./pages/ProjectDetail";
import Pelayanan from "./pages/Pelayanan";
import Karir from "./pages/Karir";
import News from "./pages/News";
import Pajak from "./pages/Pajak";
import Kontak from "./pages/Kontak";
import NotFound from "./pages/NotFound";
import NewsDetail from "./pages/NewsDetail";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminPerusahaan from "./pages/AdminPerusahaan";
import AdminProyek from "./pages/AdminProyek";
import AdminPelayanan from "./pages/AdminPelayanan";
import AdminKarir from "./pages/AdminKarir";
import AdminNews from "./pages/AdminNews";
import AdminPajak from "./pages/AdminPajak";
import AdminKontak from "./pages/AdminKontak";
import AdminPublicLogin from "./pages/AdminPublicLogin";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/perusahaan" element={<Perusahaan />} />
          <Route path="/proyek" element={<Proyek />} />
                    <Route path="/proyek/:id" element={<ProjectDetail />} />
          <Route path="/pelayanan" element={<Pelayanan />} />
          <Route path="/karir" element={<Karir />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/pajak" element={<Pajak />} />
                    <Route path="/kontak" element={<Kontak />} />
                    <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/perusahaan" element={<AdminPerusahaan />} />
          <Route path="/admin/proyek" element={<AdminProyek />} />
          <Route path="/admin/pelayanan" element={<AdminPelayanan />} />
          <Route path="/admin/karir" element={<AdminKarir />} />
          <Route path="/admin/news" element={<AdminNews />} />
          <Route path="/admin/pajak" element={<AdminPajak />} />
                    <Route path="/admin/kontak" element={<AdminKontak />} />
                    <Route path="/admin/public-login" element={<AdminPublicLogin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;