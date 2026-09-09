import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, ArrowLeft, Globe, Shield, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";

const AdminPublicLogin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simple validation
    if (!username || !password) {
      setError("Mohon isi semua field");
      setIsLoading(false);
      return;
    }

    // Simulate login check
    setTimeout(() => {
      if (username === "admin" && password === "admin123") {
        toast({
          title: "Berhasil!",
          description: "Login ke panel publik berhasil. Mengarahkan ke halaman utama...",
        });
        // Navigate to public site (home page)
        setTimeout(() => {
          navigate("/");
        }, 1000);
      } else {
        setError("Username atau password salah");
        setIsLoading(false);
        toast({
          title: "Gagal!",
          description: "Username atau password tidak valid.",
          variant: "destructive",
        });
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-border p-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate("/admin/dashboard")}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <Building2 className="w-6 h-6 text-orange-500" />
            <span className="text-xl font-black text-slate-900">Login Panel Publik</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 sm:p-8 lg:p-8">
        <Card className="bg-white rounded-2xl shadow-sm border border-border">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 text-white flex items-center justify-center shadow-lg">
                <Globe className="w-8 h-8" />
              </div>
            </div>
            <CardTitle className="font-black text-slate-900 text-2xl">Panel Publik CV MODERN JAYA BARU</CardTitle>
            <CardDescription className="text-slate-600">
              Login untuk mengakses halaman publik perusahaan yang telah disinkronkan
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-slate-700">Username</Label>
                <div className="relative">
                  <LogIn className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    type="text"
                    placeholder="Masukkan username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-10 h-11 rounded-lg border-slate-300 focus:border-orange-500 focus:ring-orange-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-semibold text-slate-700">Password</Label>
                <div className="relative">
                  <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    type="password"
                    placeholder="Masukkan password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 h-11 rounded-lg border-slate-300 focus:border-orange-500 focus:ring-orange-500"
                  />
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm flex items-center gap-2">
                  <span>{error}</span>
                </div>
              )}

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 text-sm uppercase tracking-wide"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                    Memproses...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <span>Login ke Panel Publik</span>
                    <LogIn className="w-4 h-4" />
                  </span>
                )}
              </Button>
            </form>

            <div className="pt-4 border-t border-slate-200">
              <div className="p-4 rounded-lg bg-orange-50 border border-orange-100">
                <p className="text-xs font-semibold text-orange-700 mb-2">Kredensial Default:</p>
                <p className="text-xs text-slate-600">Username: <span className="font-mono font-bold text-slate-800">admin</span></p>
                <p className="text-xs text-slate-600">Password: <span className="font-mono font-bold text-slate-800">admin123</span></p>
              </div>
            </div>

            <div className="text-center pt-4">
              <p className="text-xs text-slate-500">
                Login ini akan mengarahkan Anda ke halaman publik yang telah disinkronkan dengan data admin terbaru
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminPublicLogin;