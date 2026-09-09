import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, ArrowLeft, Globe, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const AdminPublicLogin = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect directly to public page without admin login
    const timer = setTimeout(() => {
      navigate("/");
    }, 500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-border p-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate("/admin/dashboard")}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <Building2 className="w-6 h-6 text-orange-500" />
            <span className="text-xl font-black text-slate-900">Panel Publik</span>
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
              Mengalihkan Anda ke halaman publik tanpa login admin
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-green-100 text-green-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <p className="text-sm text-slate-600">
              Anda sedang dialihkan ke halaman publik...
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminPublicLogin;