"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Layers, Search, Loader2 } from "lucide-react";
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
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="hero py-[80px] md:py-[110px] relative">
        <div className="max-w-[1280px] mx-auto px-4 md:px-0 hero-grid grid grid-cols-1 lg:grid-cols-2 gap-[50px] lg:gap-[70px] items-center">
          <div>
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
                className="bg-ink text-white font-sans text-[15px] font-semibold px-[22px] py-3.5 rounded-full inline-flex items-center gap-2 hover:-translate-y-0.5 hover:shadow-scrapbook-hover transition duration-250"
              >
                PDF&apos;leri Görüntüle
                <ArrowRight size={16} />
              </a>
              <a
                href="#kategoriler"
                className="bg-white text-ink border border-ash font-sans text-[15px] font-semibold px-[22px] py-3.5 rounded-full inline-flex items-center gap-2 hover:-translate-y-0.5 hover:shadow-scrapbook-hover transition duration-250"
              >
                Kategori Keşfet
              </a>
            </div>
          </div>

          {/* RIGHT HERO SIDE: DYNAMIC LIBRARY CARD */}
          <div id="arsiv" className="dashboard dashboard-canvas-overlay relative bg-white rounded-[30px] p-6 shadow-scrapbook overflow-hidden">
            <div className="dashboard-top flex justify-between items-center mb-6 relative z-20">
              <div className="w-full">
                <div className="flex justify-between items-center">
                  <strong className="text-ink font-sans text-[16px] flex items-center gap-2 font-bold uppercase tracking-wider">
                    <BookOpen size={18} className="text-[#ff4500]" />
                    PDF KÜTÜPHANESİ
                  </strong>

                  {/* Dynamic sorting dropdown */}
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="bg-[#f7f7f7] text-[13px] font-sans font-semibold border border-ash rounded-full px-3 py-1.5 outline-none cursor-pointer text-ink hover:bg-white transition"
                  >
                    <option value="recent">En Yeniler</option>
                    <option value="popular">En Çok Okunanlar</option>
                    <option value="downloads">En Çok İndirilenler</option>
                    <option value="featured">Öne Çıkanlar</option>
                  </select>
                </div>

                <SearchBar value={search} onChange={setSearch} placeholder="Kütüphanede ara..." />
              </div>
            </div>

            {/* DYNAMIC LISTING */}
            <div className="relative z-20 max-h-[380px] overflow-y-auto pr-1">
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
                filteredPdfs.map((pdf) => (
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
                ))
              ) : (
                // EMPTY STATE
                <div className="text-center py-12 px-4 bg-[#f7f7f7] rounded-[22px] border-2 border-dashed border-ash">
                  <span className="text-[32px] block mb-2 select-none">📭</span>
                  <h4 className="font-serif text-lg font-bold text-ink">Eşleşen PDF Bulunamadı</h4>
                  <p className="text-[13px] text-graphite font-sans mt-1">
                    Farklı bir arama yapmayı veya kategori filtresini temizlemeyi deneyin.
                  </p>
                  {selectedCategory && (
                    <button
                      onClick={() => setSelectedCategory("")}
                      className="mt-3.5 bg-ink text-white font-sans text-[12px] font-semibold py-1.5 px-3.5 rounded-full cursor-pointer"
                    >
                      Filtreyi Temizle
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section id="kategoriler" className="py-[80px] md:py-[100px] border-t border-ash/40">
        <div className="max-w-[1280px] mx-auto px-4 md:px-0">
          <div className="section-title text-center mb-[50px] md:mb-[60px]">
            <h2 className="font-serif text-[38px] sm:text-[46px] lg:text-[54px] leading-[1.05] tracking-tight font-normal text-ink mb-4">
              PDF kategorileri
            </h2>
            <p className="max-w-[700px] mx-auto text-[15px] sm:text-[16px] leading-relaxed text-graphite font-sans font-medium">
              Tüm dökümanlarını düzenli kategoriler altında sakla ve kullanıcıların kolayca erişmesini sağla.
              Filtrelemek istediğin kategoriye tıkla.
            </p>
          </div>

          {/* CATEGORIES GRID */}
          <div className="category-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[22px]">
            {categories.map((cat) => (
              <CategoryCard
                key={cat.id}
                name={cat.name}
                count={cat._count.pdfs}
                isSelected={selectedCategory === cat.slug}
                onClick={() => handleCategorySelect(cat.slug)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
