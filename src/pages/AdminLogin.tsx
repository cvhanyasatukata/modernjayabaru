import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Lock,
  User,
  Shield,
  ArrowRight,
  Building2,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const AdminLogin = () => {
  const navigate = useNavigate();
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
        if (username === "cvmodernjayabaru@gmail.com" && password === "cvmodernjayabaru@2026") {
          navigate("/admin/dashboard");
        } else {
          setError("Username atau password salah");
          setIsLoading(false);
        }
      }, 1000);
    };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo & Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-xl mb-4">
            <Building2 className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">
            CV MODERN JAYA BARU
          </h1>
          <p className="text-slate-400 text-sm mt-1">Panel Administrasi</p>
        </div>

        {/* Login Card */}
        <Card className="bg-white/95 backdrop-blur-sm border-slate-200 shadow-2xl rounded-2xl">
          <CardHeader className="space-y-1 pb-6">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-orange-100 text-orange-600 mx-auto mb-3">
              <Shield className="w-6 h-6" />
            </div>
            <CardTitle className="text-xl font-black text-center text-slate-900">
              Masuk ke Panel Admin
            </CardTitle>
            <CardDescription className="text-center text-slate-500 text-sm">
              Masukkan kredensial Anda untuk mengakses dashboard
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-0">
            <form onSubmit={handleLogin} className="space-y-5">
              {/* Username Field */}
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-slate-700">
                  Username
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    type="text"
                    placeholder="Masukkan username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-10 h-11 rounded-lg border-slate-300 focus:border-orange-500 focus:ring-orange-500"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-slate-700">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    type="password"
                    placeholder="Masukkan password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 h-11 rounded-lg border-slate-300 focus:border-orange-500 focus:ring-orange-500"
                  />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm flex items-center gap-2">
                  <span>{error}</span>
                </div>
              )}

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500 cursor-pointer"
                  />
                  <span className="text-slate-600 group-hover:text-slate-900 transition-colors">
                    Ingat saya
                  </span>
                </label>
                <a
                  href="#"
                  className="text-orange-600 hover:text-orange-700 font-medium transition-colors"
                >
                  Lupa password?
                </a>
              </div>

              {/* Login Button */}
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
                    <span>Masuk</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                )}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-2 text-slate-400">Informasi Login</span>
              </div>
            </div>

            {/* Default Credentials */}
                        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                          <p className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5 text-slate-500" />
                            Kredensial Default:
                          </p>
                          <p className="text-xs text-slate-500">Username: <span className="font-mono font-bold text-slate-700">cvmodernjayabaru@gmail.com</span></p>
                          <p className="text-xs text-slate-500">Password: <span className="font-mono font-bold text-slate-700">cvmodernjayabaru@2026</span></p>
                        </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6 text-slate-500 text-xs">
          <p>© 2026 CV MODERN JAYA BARU — All Rights Reserved</p>
          <p className="mt-1 text-slate-400">
            Didirikan berdasarkan Akta No. 19 tanggal 17 April 2017
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;