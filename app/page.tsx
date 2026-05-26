"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Search, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import PdfCard from "@/components/pdf-card";
import CategoryCard from "@/components/category-card";
import SearchBar from "@/components/search-bar";

interface Pdf {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  pdfUrl: string;
  views: number;
  downloads: number;
  featured: boolean;
  category: {
    name: string;
    slug: string;
  };
}

interface Category {
  id: string;
  name: string;
  slug: string;
  _count: {
    pdfs: number;
  };
}

const listContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

export default function HomePage() {
  const [pdfs, setPdfs] = useState<Pdf[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [sort, setSort] = useState("recent");
  const [loading, setLoading] = useState(true);

  // Fetch initial data
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        // Load categories
        const catRes = await fetch("/api/categories");
        const catData = await catRes.json();
        setCategories(catData);

        // Load PDFs
        const pdfRes = await fetch(`/api/pdfs?sort=${sort}`);
        const pdfData = await pdfRes.json();
        setPdfs(pdfData);
      } catch (err) {
        console.error("Error loading homepage data:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [sort]);

  // Handle category filter toggle
  const handleCategorySelect = (slug: string) => {
    if (selectedCategory === slug) {
      setSelectedCategory(""); // Toggle off
    } else {
      setSelectedCategory(slug);
    }
  };

  // Perform client-side filter for real-time responsiveness
  const filteredPdfs = pdfs.filter((pdf) => {
    const matchesSearch =
      pdf.title.toLowerCase().includes(search.toLowerCase()) ||
      (pdf.description && pdf.description.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory = selectedCategory ? pdf.category.slug === selectedCategory : true;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full relative overflow-hidden">
      {/* BACKGROUND DESK ATMOSPHERE */}
      <div className="absolute -top-12 left-10 w-96 h-96 bg-mint/5 rounded-full filter blur-[100px] pointer-events-none z-0" />
      <div className="absolute top-[60%] right-5 w-80 h-80 bg-periwinkle/5 rounded-full filter blur-[90px] pointer-events-none z-0" />

      {/* HERO SECTION */}
      <section className="hero py-[60px] md:py-[90px] relative z-10">
        <div className="max-w-[1280px] mx-auto px-4 md:px-0 hero-grid grid grid-cols-1 lg:grid-cols-2 gap-[50px] lg:gap-[70px] items-center">
          
          {/* LEFT INTRO HERO */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
          >
            <h1 className="font-serif text-[42px] sm:text-[52px] lg:text-[66px] leading-[1.05] tracking-tighter text-ink font-normal max-w-[650px]">
              PDF arşivini modern ve estetik şekilde yönet.
            </h1>

            <p className="mt-6 text-[16px] sm:text-[18px] leading-relaxed text-graphite font-sans font-medium max-w-[560px]">
              Kullanıcılar kategorilere göre PDF görüntüleyebilir, online okuyabilir ve indirebilir.
              Sen ise admin panelinden kolayca yeni dosyalar yükleyip tüm sistemi yönetebilirsin.
            </p>

            <div className="hero-actions mt-9 flex flex-wrap gap-4">
              <a
                href="#arsiv"
                className="bg-ink text-white font-sans text-[15px] font-semibold px-[22px] py-3.5 rounded-full inline-flex items-center gap-2 hover:-translate-y-0.5 active:scale-95 hover:shadow-scrapbook-hover transition-all duration-200"
              >
                PDF&apos;leri Görüntüle
                <ArrowRight size={16} />
              </a>
              <a
                href="#kategoriler"
                className="bg-white text-ink border border-ash font-sans text-[15px] font-semibold px-[22px] py-3.5 rounded-full inline-flex items-center gap-2 hover:-translate-y-0.5 active:scale-95 hover:shadow-scrapbook-hover transition-all duration-200"
              >
                Kategori Keşfet
              </a>
            </div>
          </motion.div>

          {/* RIGHT HERO SIDE: DYNAMIC LIBRARY CARD */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            id="arsiv"
            className="dashboard dashboard-canvas-overlay relative bg-[#fffdfb]/60 backdrop-blur-xl rounded-[32px] p-8 border border-white/50 shadow-[0_25px_60px_-15px_rgba(3,3,2,0.05),0_10px_20px_-5px_rgba(3,3,2,0.02)] overflow-hidden transition-all duration-300 hover:shadow-[0_30px_70px_-10px_rgba(3,3,2,0.08)]"
          >
            {/* Washi tape details */}
            <div className="absolute top-2 left-6 w-20 h-6.5 bg-[#fde99b]/40 rotate-[-4deg] z-30 opacity-70 select-none border-b border-dashed border-ink/5" style={{ clipPath: "polygon(0% 0%, 5% 100%, 95% 100%, 100% 0%)" }} />

            <div className="dashboard-top flex justify-between items-center mb-6 relative z-20">
              <div className="w-full">
                <div className="flex justify-between items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-3.5">
                    {/* Sophisticated Gold Watermarked Open Book Icon */}
                    <div className="relative p-2 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-center shadow-sm select-none">
                      <BookOpen size={22} className="text-[#d4af37] stroke-[2.2] filter drop-shadow-[0_1px_2px_rgba(212,175,55,0.3)]" />
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-transparent via-[#d4af37]/5 to-transparent pointer-events-none animate-pulse" />
                    </div>
                    
                    <h2 className="text-[#1c1c1a] font-serif text-[23px] font-bold tracking-tight">
                      PDF KÜTÜPHANESİ
                    </h2>
                  </div>

                  {/* Dynamic sorting dropdown */}
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="bg-[#f7f7f7] text-[13px] font-sans font-semibold border border-ash rounded-full px-3.5 py-2 outline-none cursor-pointer text-ink hover:bg-white active:scale-95 transition"
                  >
                    <option value="recent">En Yeniler</option>
                    <option value="popular">En Çok Okunanlar</option>
                    <option value="downloads">En Çok İndirilenler</option>
                    <option value="featured">Öne Çıkanlar</option>
                  </select>
                </div>

                <SearchBar value={search} onChange={setSearch} placeholder="Aramak istediğiniz PDF..." />
              </div>
            </div>

            {/* DYNAMIC LISTING WITH FRAMER CASCADES */}
            <div className="relative z-20 max-h-[380px] overflow-y-auto pr-1">
              <AnimatePresence mode="popLayout">
                {loading ? (
                  // SKELETON LOADING
                  <div className="flex flex-col gap-3 py-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="animate-pulse bg-[#f7f7f7] rounded-[22px] p-5 flex justify-between items-center">
                        <div className="flex gap-4 items-center w-full">
                          <div className="w-[58px] h-[58px] rounded-[18px] bg-ash/60" />
                          <div className="flex-1 space-y-2">
                            <div className="h-4 bg-ash/60 rounded w-2/3" />
                            <div className="h-3 bg-ash/60 rounded w-1/3" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : filteredPdfs.length > 0 ? (
                  <motion.div
                    variants={listContainerVariants}
                    initial="hidden"
                    animate="show"
                    className="space-y-1"
                  >
                    {filteredPdfs.map((pdf) => (
                      <PdfCard
                        key={pdf.id}
                        id={pdf.id}
                        title={pdf.title}
                        category={pdf.category}
                        pdfUrl={pdf.pdfUrl}
                        views={pdf.views}
                        downloads={pdf.downloads}
                        description={pdf.description}
                      />
                    ))}
                  </motion.div>
                ) : (
                  // AUDITED HANDWRITTEN SCRAPBOOK EMPTY STATE
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-12 px-6 bg-[#fdfaf6] border border-ash/40 rounded-[24px] shadow-sm relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 w-full h-1 bg-[#ff4500]/10" />
                    <span className="text-[34px] block mb-2 select-none">📭</span>
                    <h4 className="font-serif text-lg font-bold text-ink">Eşleşen PDF Bulunamadı</h4>
                    <p className="text-[13px] text-graphite font-sans mt-1 max-w-sm mx-auto leading-relaxed">
                      Arama terimini değiştirebilir veya aktif kategori filtrelemesini kaldırarak tüm kütüphaneyi yeniden listeleyebilirsiniz.
                    </p>
                    {selectedCategory && (
                      <button
                        onClick={() => setSelectedCategory("")}
                        className="mt-4 bg-ink text-white font-sans text-[12px] font-bold py-2 px-4 rounded-full hover:opacity-90 active:scale-95 transition cursor-pointer"
                      >
                        Kategori Filtresini Kaldır
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section id="kategoriler" className="py-[70px] md:py-[90px] border-t border-ash/30 relative z-10">
        <div className="max-w-[1280px] mx-auto px-4 md:px-0">
          <div className="section-title text-center mb-[50px] md:mb-[60px]">
            <h2 className="font-serif text-[38px] sm:text-[46px] lg:text-[54px] leading-[1.05] tracking-tight font-normal text-ink mb-4">
              PDF kategorileri
            </h2>
            <p className="max-w-[700px] mx-auto text-[15px] sm:text-[16px] leading-relaxed text-graphite font-sans font-medium">
              Tüm dökümanlarını düzenli kategoriler altında sakla ve kullanıcıların kolayca erişmesini sağla.
              Filtrelemek istediğin kategoriye tıklayarak kütüphaneyi anında güncelle.
            </p>
          </div>

          {/* CATEGORIES GRID WITH CASACADING SPRING ENTRY */}
          <motion.div
            variants={listContainerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="category-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[22px]"
          >
            {categories.map((cat) => (
              <CategoryCard
                key={cat.id}
                name={cat.name}
                count={cat._count.pdfs}
                isSelected={selectedCategory === cat.slug}
                onClick={() => handleCategorySelect(cat.slug)}
              />
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
