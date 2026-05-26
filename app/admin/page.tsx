"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession, signIn } from "next-auth/react";
import { Loader2, ShieldAlert, Key, Mail, ArrowRight } from "lucide-react";

export default function AdminLoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // If already logged in, redirect to the dashboard
  useEffect(() => {
    if (status === "authenticated") {
      router.push("/admin/dashboard");
    }
  }, [status, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Lütfen e-posta ve şifrenizi girin.");
      return;
    }

    try {
      setError("");
      setSubmitting(true);

      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setError(res.error || "Giriş başarısız. Lütfen bilgilerinizi kontrol edin.");
        setSubmitting(false);
      } else {
        router.push("/admin/dashboard");
      }
    } catch (err) {
      console.error("Login trigger error:", err);
      setError("Bir sistem hatası oluştu. Lütfen tekrar deneyin.");
      setSubmitting(false);
    }
  };

  if (status === "loading") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-ink mb-3" size={32} />
        <p className="font-serif text-lg text-ink">Yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="max-w-[450px] mx-auto px-4 py-12 md:py-[80px]">
      {/* FLOATING CARD */}
      <div className="bg-white rounded-[36px] p-8 md:p-10 shadow-scrapbook border border-ash/40 relative overflow-hidden admin-panel-pattern">
        {/* Dynamic backdrop accent */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-mint via-marigold to-periwinkle" />

        <div className="text-center mb-8 relative z-10">
          <span className="text-[36px] block mb-2 select-none">🔑</span>
          <h1 className="font-serif text-[28px] md:text-[32px] font-normal text-ink tracking-tight">
            Yönetim Paneli
          </h1>
          <p className="text-graphite font-sans text-[13px] font-semibold uppercase tracking-wider mt-1.5">
            Admin Giriş Yetkilendirmesi
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-4 mb-6 flex gap-3 items-start text-[14px] font-medium font-sans relative z-10">
            <ShieldAlert className="text-red-500 shrink-0 mt-0.5" size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          {/* EMAIL */}
          <div className="space-y-1.5">
            <label className="text-[13px] font-sans font-bold text-graphite uppercase tracking-wide flex items-center gap-1.5">
              <Mail size={14} className="text-stone" />
              E-posta Adresi
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@lectapdf.com"
              className="w-full bg-[#f7f7f7] border-2 border-transparent focus:border-stone rounded-2xl px-4 py-3.5 outline-none font-sans font-medium text-ink transition"
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="space-y-1.5">
            <label className="text-[13px] font-sans font-bold text-graphite uppercase tracking-wide flex items-center gap-1.5">
              <Key size={14} className="text-stone" />
              Giriş Şifresi
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#f7f7f7] border-2 border-transparent focus:border-stone rounded-2xl px-4 py-3.5 outline-none font-sans font-medium text-ink transition"
              required
            />
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-ink text-white font-sans text-[15px] font-bold py-4 rounded-full flex items-center justify-center gap-2 hover:-translate-y-0.5 hover:shadow-scrapbook-hover transition duration-200 disabled:opacity-50 cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                Giriş Yapılıyor...
              </>
            ) : (
              <>
                Sisteme Giriş Yap
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        <div className="text-center mt-6 text-stone text-[12px] font-sans relative z-10">
          LectaPdf © {new Date().getFullYear()} — Tüm Hakları Saklıdır.
        </div>
      </div>
    </div>
  );
}
