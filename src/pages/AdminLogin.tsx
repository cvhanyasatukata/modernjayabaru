import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Lock,
  User,
  Shield,
  ArrowRight,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (!identifier || !password) {
      setError("Mohon isi email dan password");
      setIsLoading(false);
      return;
    }

    try {
      // Try sign in first
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: identifier,
        password: password,
      });

      if (signInError) {
        // If user not found, try sign up
        if (signInError.message.includes("User not found") || signInError.message.includes("Invalid login credentials")) {
          const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
            email: identifier,
            password: password,
            options: {
              emailRedirectTo: window.location.origin + "/admin/dashboard",
            },
          });

          if (signUpError) {
            setError(signUpError.message);
            setIsLoading(false);
            return;
          }

          // Sign up sent confirmation email - ask user to check email
          // For immediate access, we'll auto-sign in the user if session exists
          if (signUpData.user && signUpData.session) {
            navigate("/admin/dashboard");
          } else {
            setError("Akun berhasil dibuat. Silakan cek email untuk verifikasi, atau gunakan login ulang.");
            setIsLoading(false);
          }
          return;
        }

        setError(signInError.message);
        setIsLoading(false);
        return;
      }

      if (data.session) {
        navigate("/admin/dashboard");
      }
    } catch (err) {
      setError("Terjadi kesalahan saat login");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-xl mb-4">
            <Building2 className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">
            CV MODERN JAYA BARU
          </h1>
          <p className="text-slate-400 text-sm mt-1">Panel Administrasi</p>
        </div>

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
            <form onSubmit={handleAuth} className="space-y-5">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-slate-700">
                  Email
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    type="email"
                    placeholder="Masukkan email"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    className="pl-10 h-11 rounded-lg border-slate-300 focus:border-orange-500 focus:ring-orange-500"
                  />
                </div>
              </div>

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

              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm flex items-center gap-2">
                  <span>{error}</span>
                </div>
              )}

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
                  onClick={() => setIsSignUp(!isSignUp)}
                >
                  {isSignUp ? "Sudah punya akun? Login" : "Belum punya akun? Daftar"}
                </a>
              </div>

              {/* Signup/Toggle Section */}
              {isSignUp && (
                <div className="pt-4 border-t border-slate-200">
                  <h3 className="text-sm font-medium text-slate-700 text-center">Buat Akun Admin</h3>
                  <p className="text-xs text-slate-500 text-center mb-4">
                    Daftar untuk mendapatkan akses ke panel administrasi
                  </p>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-10 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 text-sm uppercase tracking-wide"
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                        Membuat akun...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <span>Daftar dengan Email</span>
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    )}
                  </Button>
                </div>
              )}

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

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-2 text-slate-400">Kredensial Admin</span>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500 text-center">
                Email: <strong>admin@cvmodernjayabaru.com</strong>
              </p>
              <p className="text-xs text-slate-500 text-center mt-1">
                Password: <strong>admin123</strong>
              </p>
            </div>
          </CardContent>
        </Card>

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