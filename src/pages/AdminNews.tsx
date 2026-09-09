import React from "react";
import { useNavigate } from "react-router-dom";
import { Newspaper, ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";

const AdminNews = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [news, setNews] = React.useState([
    {
      id: 1,
      title: "Corporia Raih Penghargaan Inovasi Digital 2024",
      excerpt: "Kami bangga menerima penghargaan Inovasi Digital Terbaik dari Asosiasi Teknologi Indonesia",
      date: "15 Januari 2024",
      category: "Penghargaan",
    },
    {
      id: 2,
      title: "Peluncuran Platform AI Kami untuk Otomatisasi Bisnis",
      excerpt: "Platform baru kami membantu perusahaan meningkatkan efisiensi hingga 40% dengan teknologi AI",
      date: "3 Januari 2024",
      category: "Produk",
    },
  ]);

  const handleSave = () => {
    toast({
      title: "Berhasil!",
      description: "Berita telah disimpan.",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-border p-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate("/admin/dashboard")}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <Newspaper className="w-6 h-6 text-orange-500" />
            <span className="text-xl font-black text-slate-900">Kelola Berita</span>
          </div>
          <Button onClick={handleSave} className="bg-orange-500 hover:bg-orange-600">
            <Save className="w-4 h-4 mr-2" />
            Simpan
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 sm:p-8 lg:p-8 space-y-6">
        <Card className="bg-white rounded-2xl shadow-sm border border-border">
          <CardHeader>
            <CardTitle className="font-black text-slate-900">Daftar Berita</CardTitle>
            <CardDescription>Kelola berita & artikel CV Modern Jaya Baru</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {news.map((item) => (
                <div key={item.id} className="p-4 rounded-lg bg-orange-50 border border-orange-100">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-xs text-orange-500">{item.category}</p>
                    </div>
                    <span className="text-xs font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded">
                      {item.date}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 line-clamp-2">
                    {item.excerpt}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white rounded-2xl shadow-sm border border-border">
          <CardHeader>
            <CardTitle className="font-black text-slate-900">Tambah Berita</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Judul Berita</Label>
                <Input placeholder="Contoh: Corporateia Raih Penghargaan" />
              </div>
              <div className="space-y-2">
                <Label>Kategori</Label>
                <Input placeholder="Contoh: Penghargaan" />
              </div>
            </div>
            <div>
              <Label>Ekstrak</Label>
              <Textarea placeholder="Ringkasan berita..." rows={3} />
            </div>
            <div>
              <Label>Tanggal</Label>
              <Input placeholder="Contoh: 15 Januari 2024" />
            </div>
            <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600">
              <Save className="w-4 h-4 mr-2" />
              Tambah Berita
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminNews;