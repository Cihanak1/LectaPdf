"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import { Menu, X, Shield, LayoutDashboard, LogOut, Home } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-5 z-[100] mt-5 px-4 md:px-0 max-w-[1280px] mx-auto w-full">
      <div className="bg-white/75 backdrop-blur-[16px] rounded-full py-3.5 px-6 flex items-center justify-between shadow-[rgba(0,0,0,0.1)_0px_1px_3px_0px,rgba(0,0,0,0.1)_0px_1px_2px_-1px]">
        {/* LOGO */}
        <Link href="/" className="logo text-xl font-bold tracking-tight text-ink font-sans">
          Lecta<span className="text-[#ff4500]">Pdf</span>
        </Link>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-7">
          <Link href="/" className="relative text-ink text-[15px] font-sans nav-link-effect">
            Ana Sayfa
          </Link>
          <a href="#kategoriler" className="relative text-ink text-[15px] font-sans nav-link-effect">
            Kategoriler
          </a>
          <a href="#arsiv" className="relative text-ink text-[15px] font-sans nav-link-effect">
            PDF Arşivi
          </a>
          {session ? (
            <Link href="/admin/dashboard" className="relative text-ink text-[15px] font-sans nav-link-effect">
              Yönetim Paneli
            </Link>
          ) : null}
        </div>

        {/* ACTION BUTTON */}
        <div className="hidden md:flex items-center gap-3">
          {session ? (
            <>
              <Link
                href="/admin/dashboard"
                className="bg-ink text-white font-sans px-5 py-3 rounded-full text-[15px] inline-flex items-center gap-2 hover:-translate-y-0.5 hover:shadow-scrapbook-hover transition duration-250 ease"
              >
                <LayoutDashboard size={16} />
                Dashboard
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="bg-white text-ink border border-ash font-sans px-5 py-3 rounded-full text-[15px] inline-flex items-center gap-2 hover:-translate-y-0.5 hover:shadow-scrapbook-hover transition duration-250 ease cursor-pointer"
              >
                <LogOut size={16} />
                Çıkış
              </button>
            </>
          ) : (
            <Link
              href="/admin"
              className="bg-ink text-white font-sans px-6 py-3.5 rounded-full text-[15px] inline-flex items-center gap-2 hover:-translate-y-0.5 hover:shadow-scrapbook-hover transition duration-250 ease"
            >
              <Shield size={16} />
              Admin Girişi
            </Link>
          )}
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-ink focus:outline-none p-1 transition-transform active:scale-90"
            aria-label="Menüyü aç"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER WITH ANHYDROUS SPRING */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            className="md:hidden absolute top-[70px] left-4 right-4 bg-[#f7f7f7] border border-ash rounded-3xl p-6 shadow-scrapbook flex flex-col gap-5 z-50 origin-top"
          >
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="text-ink text-[16px] font-sans border-b border-ash/50 pb-2 flex items-center gap-2"
            >
              <Home size={18} />
              Ana Sayfa
            </Link>
            <a
              href="#kategoriler"
              onClick={() => setIsOpen(false)}
              className="text-ink text-[16px] font-sans border-b border-ash/50 pb-2"
            >
              Kategoriler
            </a>
            <a
              href="#arsiv"
              onClick={() => setIsOpen(false)}
              className="text-ink text-[16px] font-sans border-b border-ash/50 pb-2"
            >
              PDF Arşivi
            </a>

            {session ? (
              <>
                <Link
                  href="/admin/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="text-ink text-[16px] font-sans border-b border-ash/50 pb-2 flex items-center gap-2"
                >
                  <LayoutDashboard size={18} />
                  Yönetim Paneli
                </Link>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    signOut({ callbackUrl: "/" });
                  }}
                  className="bg-white text-ink border border-ash py-3 px-5 rounded-full flex items-center justify-center gap-2 font-sans font-medium mt-2 cursor-pointer"
                >
                  <LogOut size={16} />
                  Çıkış Yap
                </button>
              </>
            ) : (
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="bg-ink text-white py-3.5 px-5 rounded-full flex items-center justify-center gap-2 font-sans font-medium mt-2"
              >
                <Shield size={16} />
                Admin Girişi
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
