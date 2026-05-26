"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { UploadDropzone } from "@/lib/uploadthing";
import { motion, AnimatePresence } from "framer-motion";
import {
  Loader2,
  Plus,
  Trash2,
  Edit3,
  Check,
  X,
  Layers,
  FileDown,
  Sparkles,
} from "lucide-react";

interface Pdf {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  pdfUrl: string;
  views: number;
  downloads: number;
  featured: boolean;
  categoryId: string;
  category: {
    name: string;
    slug: string;
  };
}

interface Category {
  id: string;
  name: string;
  slug: string;
  _count?: {
    pdfs: number;
  };
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [pdfs, setPdfs] = useState<Pdf[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"pdfs" | "categories">("pdfs");

  // Stats
  const [totalPdfs, setTotalPdfs] = useState(0);
  const [totalViews, setTotalViews] = useState(0);
  const [totalDownloads, setTotalDownloads] = useState(0);

  // Upload Form states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [pdfUrl, setPdfUrl] = useState("");
  const [featured, setFeatured] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadSuccess, setUploadSuccess] = useState("");

  // Category Creation states
  const [newCatName, setNewCatName] = useState("");
  const [catError, setCatError] = useState("");
  const [catSuccess, setCatSuccess] = useState("");

  // Inline PDF Edit states
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editCatId, setEditCatId] = useState("");
  const [editFeatured, setEditFeatured] = useState(false);

  // Inline Category Edit states
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [editCatName, setEditCatName] = useState("");

  // Sync data on load
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/admin");
      return;
    }
    if (status === "authenticated") {
      loadDashboardData();
    }
  }, [status, router]);

  async function loadDashboardData() {
    try {
      setLoading(true);
      // Load Categories
      const catRes = await fetch("/api/categories");
      const catData = await catRes.json();
      setCategories(catData);
      if (catData.length > 0 && !categoryId) {
        setCategoryId(catData[0].id);
      }

      // Load PDFs
      const pdfRes = await fetch("/api/pdfs?sort=recent");
      const pdfData = await pdfRes.json();
      setPdfs(pdfData);

      // Compute stats
      setTotalPdfs(pdfData.length);
      const viewsCount = pdfData.reduce((acc: number, curr: Pdf) => acc + curr.views, 0);
      const downloadsCount = pdfData.reduce((acc: number, curr: Pdf) => acc + curr.downloads, 0);
      setTotalViews(viewsCount);
      setTotalDownloads(downloadsCount);
    } catch (err) {
      console.error("Error loading dashboard data:", err);
    } finally {
      setLoading(false);
    }
  }

  // Handle PDF Creation after upload completed
  const handleSavePdf = async (url: string) => {
    try {
      setUploading(false);
      setUploadError("");

      const res = await fetch("/api/pdfs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          categoryId,
          pdfUrl: url,
          featured,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setUploadSuccess("PDF dökümanı başarıyla kütüphaneye eklendi!");
        // Reset form
        setTitle("");
        setDescription("");
        setFeatured(false);
        setPdfUrl("");
        // Reload data
        loadDashboardData();
      } else {
        setUploadError(data.error || "PDF kaydedilirken bir hata oluştu.");
      }
    } catch (err) {
      console.error("Save pdf error:", err);
      setUploadError("Veritabanı kayıt işlemi başarısız.");
    }
  };

  // Handle Category Creation
  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    try {
      setCatError("");
      setCatSuccess("");

      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newCatName.trim() }),
      });

      const data = await res.json();

      if (res.ok) {
        setCatSuccess("Yeni kategori başarıyla oluşturuldu!");
        setNewCatName("");
        loadDashboardData();
      } else {
        setCatError(data.error || "Kategori oluşturulamadı.");
      }
    } catch (err) {
      console.error("Category creation error:", err);
      setCatError("Sistem hatası.");
    }
  };

  // Handle Category Deletion
  const handleDeleteCategory = async (id: string) => {
    if (!confirm("Bu kategoriyi silmek istediğinize emin misiniz?")) return;

    try {
      setCatError("");
      setCatSuccess("");

      const res = await fetch(`/api/categories/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (res.ok) {
        setCatSuccess("Kategori başarıyla silindi!");
        loadDashboardData();
      } else {
        setCatError(data.error || "Kategori silinemedi.");
      }
    } catch (err) {
      console.error("Category deletion error:", err);
      setCatError("Kategori silinirken sistemsel hata oluştu.");
    }
  };

  // Handle Category Edit Save
  const handleUpdateCategory = async (id: string) => {
    if (!editCatName.trim()) return;

    try {
      setCatError("");
      setCatSuccess("");

      const res = await fetch(`/api/categories/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: editCatName.trim() }),
      });

      const data = await res.json();

      if (res.ok) {
        setEditingCatId(null);
        setCatSuccess("Kategori başarıyla güncellendi!");
        loadDashboardData();
      } else {
        setCatError(data.error || "Kategori güncellenemedi.");
      }
    } catch (err) {
      console.error("Category edit error:", err);
      setCatError("Kategori güncellenirken hata oluştu.");
    }
  };

  // Handle PDF Deletion
  const handleDeletePdf = async (id: string) => {
    if (!confirm("Bu PDF dökümanını silmek istediğinize emin misiniz?")) return;

    try {
      // Optimistic visual update
      const updatedPdfs = pdfs.filter((pdf) => pdf.id !== id);
      setPdfs(updatedPdfs);

      const res = await fetch(`/api/pdfs/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data.error || "Silme işlemi gerçekleştirilemedi.");
        // Rollback on error
        loadDashboardData();
      } else {
        loadDashboardData();
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Silme işlemi sırasında bir hata oluştu.");
      loadDashboardData();
    }
  };

  // Setup inline editing form
  const startEditing = (pdf: Pdf) => {
    setEditingId(pdf.id);
    setEditTitle(pdf.title);
    setEditDesc(pdf.description || "");
    setEditCatId(pdf.categoryId);
    setEditFeatured(pdf.featured);
  };

  const handleUpdatePdf = async (id: string) => {
    try {
      const res = await fetch(`/api/pdfs/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle,
          description: editDesc,
          categoryId: editCatId,
          featured: editFeatured,
        }),
      });

      if (res.ok) {
        setEditingId(null);
        loadDashboardData();
      } else {
        const data = await res.json();
        alert(data.error || "Güncelleme başarısız.");
      }
    } catch (err) {
      console.error("Update error:", err);
      alert("Güncelleme sırasında hata oluştu.");
    }
  };

  if (loading && pdfs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-ink mb-3" size={32} />
        <p className="font-serif text-lg text-ink">Yönetim Verileri Yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-0 py-8 md:py-[60px]">
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10"
      >
        <div>
          <h1 className="font-serif text-[36px] md:text-[48px] font-normal text-ink tracking-tight">
            Yönetici Kontrol Paneli
          </h1>
          <p className="text-graphite font-sans font-semibold text-[14px]">
            Sisteme giriş yapan yönetici: <span className="text-[#ff4500] font-bold">{session?.user?.email}</span>
          </p>
        </div>
      </motion.div>

      {/* STATS ANALYTICS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {/* Total PDFs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 320, damping: 24, delay: 0.05 }}
          className="bg-white rounded-3xl p-6 shadow-scrapbook border border-ash/40 flex items-center gap-5"
        >
          <div className="bg-periwinkle/30 text-ink p-4 rounded-2xl select-none text-[24px]">
            📚
          </div>
          <div>
            <span className="text-graphite text-[13px] font-sans font-bold uppercase tracking-wider block">
              Toplam Döküman
            </span>
            <strong className="text-ink font-serif text-[30px] font-bold tracking-tight">
              {totalPdfs} Adet
            </strong>
          </div>
        </motion.div>

        {/* Total Views */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 320, damping: 24, delay: 0.1 }}
          className="bg-white rounded-3xl p-6 shadow-scrapbook border border-ash/40 flex items-center gap-5"
        >
          <div className="bg-marigold/30 text-ink p-4 rounded-2xl select-none text-[24px]">
            👁️
          </div>
          <div>
            <span className="text-graphite text-[13px] font-sans font-bold uppercase tracking-wider block">
              Toplam Görüntülenme
            </span>
            <strong className="text-ink font-serif text-[30px] font-bold tracking-tight">
              {totalViews} Kez
            </strong>
          </div>
        </motion.div>

        {/* Total Downloads */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 320, damping: 24, delay: 0.15 }}
          className="bg-white rounded-3xl p-6 shadow-scrapbook border border-ash/40 flex items-center gap-5"
        >
          <div className="bg-mint/30 text-ink p-4 rounded-2xl select-none text-[24px]">
            📥
          </div>
          <div>
            <span className="text-graphite text-[13px] font-sans font-bold uppercase tracking-wider block">
              Toplam İndirilme
            </span>
            <strong className="text-ink font-serif text-[30px] font-bold tracking-tight">
              {totalDownloads} İndirme
            </strong>
          </div>
        </motion.div>
      </div>

      {/* DASHBOARD GRID: UPLOAD VS MANAGE LIST */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: UPLOAD & CATEGORIES (COL-SPAN-5) */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* UPLOAD FORM */}
          <div className="bg-white rounded-[36px] p-6 md:p-8 shadow-scrapbook border border-ash/40 relative overflow-hidden">
            <div className="mb-6">
              <strong className="text-[#ff4500] font-sans text-[12px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles size={14} />
                YENİ DOSYA YÜKLE
              </strong>
              <h2 className="font-serif text-[24px] font-normal text-ink tracking-tight mt-1">
                Döküman Yükleme Formu
              </h2>
            </div>

            {/* Bounce Alerts */}
            <AnimatePresence>
              {uploadError && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                  animate={{ opacity: 1, height: "auto", marginBottom: 20 }}
                  exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                  className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3.5 text-[13px] font-sans font-medium overflow-hidden"
                >
                  {uploadError}
                </motion.div>
              )}

              {uploadSuccess && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                  animate={{ opacity: 1, height: "auto", marginBottom: 20 }}
                  exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                  className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-3.5 text-[13px] font-sans font-medium overflow-hidden"
                >
                  {uploadSuccess}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-4">
              {/* TITLE */}
              <div className="space-y-1">
                <label className="text-[12px] font-sans font-bold text-graphite uppercase tracking-wide">
                  Döküman Başlığı
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Örn: 10. Sınıf Kimya Özeti"
                  className="w-full bg-[#f7f7f7] border-2 border-transparent focus:border-stone rounded-xl px-3.5 py-3 outline-none font-sans font-medium text-ink text-[14px] transition"
                  required
                />
              </div>

              {/* DESCRIPTION */}
              <div className="space-y-1">
                <label className="text-[12px] font-sans font-bold text-graphite uppercase tracking-wide">
                  Açıklama (İsteğe Bağlı)
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Döküman içeriği hakkında kısa bilgi girin..."
                  rows={2}
                  className="w-full bg-[#f7f7f7] border-2 border-transparent focus:border-stone rounded-xl px-3.5 py-3 outline-none font-sans font-medium text-ink text-[14px] transition resize-none"
                />
              </div>

              {/* CATEGORY & FEATURED ROW */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[12px] font-sans font-bold text-graphite uppercase tracking-wide">
                    Kategori Seçin
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full bg-[#f7f7f7] border-2 border-transparent focus:border-stone rounded-xl px-3 py-3 outline-none font-sans font-medium text-ink text-[14px] cursor-pointer"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2 pt-6 pl-2">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="w-4 h-4 rounded text-ink cursor-pointer focus:ring-0"
                  />
                  <label
                    htmlFor="featured"
                    className="text-[13px] font-sans font-semibold text-ink cursor-pointer"
                  >
                    Öne Çıkarılsın mı?
                  </label>
                </div>
              </div>

              {/* FILE UPLOADTHING AREA */}
              <div className="pt-2">
                <label className="text-[12px] font-sans font-bold text-graphite uppercase tracking-wide block mb-2">
                  PDF Dosyasını Seçin (Maks 32MB)
                </label>

                {!title ? (
                  <div className="text-center py-6 px-4 bg-linen border-2 border-dashed border-ash rounded-2xl font-sans text-[12px] text-stone font-semibold select-none">
                    Dosya yüklemek için önce bir başlık girmelisiniz.
                  </div>
                ) : (
                  <UploadDropzone
                    endpoint="pdfUploader"
                    onUploadBegin={() => {
                      setUploading(true);
                      setUploadSuccess("");
                      setUploadError("");
                    }}
                    onUploadProgress={(pct) => setUploadProgress(pct)}
                    onClientUploadComplete={(res) => {
                      if (res && res.length > 0) {
                        const fileUrl = res[0].url;
                        handleSavePdf(fileUrl);
                      }
                    }}
                    onUploadError={(error: Error) => {
                      setUploading(false);
                      setUploadError(`Yükleme hatası: ${error.message}`);
                    }}
                    className="bg-[#f7f7f7] border-2 border-dashed border-ash hover:border-stone rounded-2xl py-6 cursor-pointer ut-label:text-ink ut-label:font-bold ut-button:bg-ink ut-button:rounded-full ut-button:px-5 ut-button:py-2.5 ut-button:text-[13px]"
                  />
                )}

                <AnimatePresence>
                  {uploading && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3 space-y-1.5 overflow-hidden"
                    >
                      <div className="flex justify-between text-[12px] font-sans text-graphite font-bold">
                        <span>Dosya Sunucuya Gönderiliyor...</span>
                        <span>%{uploadProgress}</span>
                      </div>
                      <div className="w-full bg-[#efefef] rounded-full h-2 overflow-hidden">
                        <div className="bg-ink h-full transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* DYNAMIC CATEGORY CREATOR */}
          <div className="bg-white rounded-[36px] p-6 shadow-scrapbook border border-ash/40">
            <div className="mb-4">
              <strong className="text-[#ff4500] font-sans text-[12px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Layers size={14} />
                KATEGORİ EKLE
              </strong>
              <h3 className="font-serif text-[22px] font-normal text-ink tracking-tight mt-1">
                Kategori Oluşturma
              </h3>
            </div>

            <AnimatePresence>
              {catError && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                  animate={{ opacity: 1, height: "auto", marginBottom: 16 }}
                  exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                  className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3.5 text-[13px] font-sans font-medium overflow-hidden"
                >
                  {catError}
                </motion.div>
              )}

              {catSuccess && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                  animate={{ opacity: 1, height: "auto", marginBottom: 16 }}
                  exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                  className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-3.5 text-[13px] font-sans font-medium overflow-hidden"
                >
                  {catSuccess}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleCreateCategory} className="flex gap-2">
              <input
                type="text"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="Örn: Tarih Notları"
                className="flex-1 bg-[#f7f7f7] border-2 border-transparent focus:border-stone rounded-xl px-3.5 py-3 outline-none font-sans font-medium text-ink text-[14px] transition"
                required
              />
              <button
                type="submit"
                className="bg-ink text-white font-sans text-[13px] font-bold px-4 rounded-xl flex items-center gap-1 hover:opacity-90 active:scale-95 transition-all cursor-pointer"
              >
                <Plus size={16} />
                Ekle
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT COLUMN: MANAGE PANEL SWITCHER (COL-SPAN-7) */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-[36px] p-6 md:p-8 shadow-scrapbook border border-ash/40 relative overflow-hidden admin-panel-pattern">
            
            {/* TABS SWITCHER BARS */}
            <div className="flex gap-6 mb-6 border-b border-ash/50 pb-3 relative z-20">
              <button
                onClick={() => setActiveTab("pdfs")}
                className={`font-serif text-[18px] pb-1 cursor-pointer transition font-bold outline-none ${
                  activeTab === "pdfs" ? "text-ink border-b-2 border-ink" : "text-stone hover:text-ink/80"
                }`}
              >
                PDF Yönetimi
              </button>
              <button
                onClick={() => setActiveTab("categories")}
                className={`font-serif text-[18px] pb-1 cursor-pointer transition font-bold outline-none ${
                  activeTab === "categories" ? "text-ink border-b-2 border-ink" : "text-stone hover:text-ink/80"
                }`}
              >
                Kategori Yönetimi
              </button>
            </div>

            {/* TAB CONTENTS */}
            <div className="relative z-10 max-h-[700px] overflow-y-auto pr-1 space-y-4">
              <AnimatePresence mode="wait">
                {activeTab === "pdfs" ? (
                  /* PDF MANAGEMENT TAB PANEL */
                  <motion.div
                    key="pdfs-tab"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-4"
                  >
                    <AnimatePresence mode="popLayout">
                      {pdfs.length > 0 ? (
                        pdfs.map((pdf) => (
                          <motion.div
                            key={pdf.id}
                            layout
                            initial={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9, height: 0, padding: 0, marginBottom: 0, border: 0, overflow: "hidden" }}
                            transition={{ type: "spring", stiffness: 350, damping: 26 }}
                            className="admin-item bg-[#f7f7f7] border border-ash/60 rounded-2xl p-4 flex flex-col gap-3 justify-between transition hover:border-stone"
                          >
                            {editingId === pdf.id ? (
                              /* PDF EDIT FORM */
                              <div className="w-full space-y-3">
                                <div className="space-y-1">
                                  <label className="text-[11px] font-sans font-bold uppercase text-graphite">
                                    Döküman Başlığı
                                  </label>
                                  <input
                                    type="text"
                                    value={editTitle}
                                    onChange={(e) => setEditTitle(e.target.value)}
                                    className="w-full bg-white border border-ash rounded-lg px-3 py-2 outline-none font-sans text-[13px]"
                                  />
                                </div>

                                <div className="space-y-1">
                                  <label className="text-[11px] font-sans font-bold uppercase text-graphite">
                                    Açıklama
                                  </label>
                                  <textarea
                                    value={editDesc}
                                    onChange={(e) => setEditDesc(e.target.value)}
                                    className="w-full bg-white border border-ash rounded-lg px-3 py-2 outline-none font-sans text-[13px] resize-none"
                                    rows={2}
                                  />
                                </div>

                                <div className="grid grid-cols-2 gap-3 items-center">
                                  <div className="space-y-1">
                                    <label className="text-[11px] font-sans font-bold uppercase text-graphite">
                                      Kategori
                                    </label>
                                    <select
                                      value={editCatId}
                                      onChange={(e) => setEditCatId(e.target.value)}
                                      className="w-full bg-white border border-ash rounded-lg px-2 py-2 outline-none font-sans text-[13px]"
                                    >
                                      {categories.map((cat) => (
                                        <option key={cat.id} value={cat.id}>
                                          {cat.name}
                                        </option>
                                      ))}
                                    </select>
                                  </div>

                                  <div className="flex items-center gap-1.5 pt-4">
                                    <input
                                      type="checkbox"
                                      id={`edit-feat-${pdf.id}`}
                                      checked={editFeatured}
                                      onChange={(e) => setEditFeatured(e.target.checked)}
                                      className="w-4 h-4 rounded text-ink cursor-pointer"
                                    />
                                    <label
                                      htmlFor={`edit-feat-${pdf.id}`}
                                      className="text-[12px] font-sans font-semibold text-ink cursor-pointer"
                                    >
                                      Öne Çıkarılsın
                                    </label>
                                  </div>
                                </div>

                                <div className="flex justify-end gap-2 pt-2 border-t border-ash/40">
                                  <button
                                    onClick={() => handleUpdatePdf(pdf.id)}
                                    className="bg-green-600 text-white font-sans text-[12px] font-bold py-1.5 px-3 rounded-full flex items-center gap-1 cursor-pointer hover:opacity-90 transition"
                                  >
                                    <Check size={14} /> Kaydet
                                  </button>
                                  <button
                                    onClick={() => setEditingId(null)}
                                    className="bg-white text-ink border border-ash font-sans text-[12px] font-bold py-1.5 px-3 rounded-full flex items-center gap-1 cursor-pointer hover:bg-linen/80 transition"
                                  >
                                    <X size={14} /> İptal
                                  </button>
                                </div>
                              </div>
                            ) : (
                              /* PDF DISPLAY */
                              <div className="flex justify-between items-center w-full">
                                <div className="flex items-center gap-3">
                                  <div className="w-[42px] h-[42px] bg-white border border-ash rounded-xl flex items-center justify-center text-lg select-none">
                                    📄
                                  </div>
                                  <div>
                                    <h4 className="text-[14px] font-sans font-bold text-ink leading-tight line-clamp-1">
                                      {pdf.title.toLowerCase() === pdf.category.name.toLowerCase() && pdf.description
                                        ? pdf.description
                                        : pdf.title}
                                    </h4>
                                    <div className="flex gap-2.5 text-[11px] font-sans text-graphite mt-1 font-semibold">
                                      <span className="text-[#ff4500]">{pdf.category.name}</span>
                                      <span>•</span>
                                      <span>{pdf.views} izlenme</span>
                                      {pdf.featured && (
                                        <>
                                          <span>•</span>
                                          <span className="text-yellow-600 font-bold uppercase tracking-wider text-[10px]">
                                            Öne Çıkan
                                          </span>
                                        </>
                                      )}
                                    </div>
                                  </div>
                                </div>

                                <div className="flex gap-2">
                                  <button
                                    onClick={() => startEditing(pdf)}
                                    className="p-2 bg-white border border-ash hover:border-stone rounded-full text-ink hover:-translate-y-0.5 transition cursor-pointer"
                                    title="Düzenle"
                                  >
                                    <Edit3 size={14} />
                                  </button>

                                  <button
                                    onClick={() => handleDeletePdf(pdf.id)}
                                    className="p-2 bg-white border border-ash hover:border-red-400 hover:text-red-500 rounded-full text-ink hover:-translate-y-0.5 transition cursor-pointer"
                                    title="Sil"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </div>
                            )}
                          </motion.div>
                        ))
                      ) : (
                        <div className="text-center py-12 px-4 bg-linen rounded-2xl border-2 border-dashed border-ash">
                          <span className="text-[28px] block mb-1">📁</span>
                          <h4 className="font-serif text-md font-bold text-ink">Henüz PDF Yüklenmemiş</h4>
                          <p className="text-[12px] text-graphite font-sans mt-0.5">
                            Sol taraftaki form aracılığıyla ilk dökümanı hemen yükleyebilirsiniz.
                          </p>
                        </div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  /* CATEGORY MANAGEMENT TAB PANEL */
                  <motion.div
                    key="categories-tab"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-4"
                  >
                    <AnimatePresence mode="popLayout">
                      {categories.map((cat) => (
                        <motion.div
                          key={cat.id}
                          layout
                          initial={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9, height: 0, padding: 0, marginBottom: 0, border: 0, overflow: "hidden" }}
                          transition={{ type: "spring", stiffness: 350, damping: 26 }}
                          className="admin-item bg-[#f7f7f7] border border-ash/60 rounded-2xl p-4 flex flex-col gap-2 transition hover:border-stone"
                        >
                          {editingCatId === cat.id ? (
                            /* CATEGORY EDIT FORM */
                            <div className="w-full flex gap-2 items-center">
                              <input
                                type="text"
                                value={editCatName}
                                onChange={(e) => setEditCatName(e.target.value)}
                                className="flex-1 bg-white border border-ash rounded-lg px-3 py-2 outline-none font-sans text-[13px]"
                                required
                              />
                              <button
                                onClick={() => handleUpdateCategory(cat.id)}
                                className="bg-green-600 text-white p-2.5 rounded-full cursor-pointer hover:opacity-90 transition active:scale-90"
                                title="Kategoriyi Kaydet"
                              >
                                <Check size={14} />
                              </button>
                              <button
                                onClick={() => setEditingCatId(null)}
                                className="bg-white text-ink border border-ash p-2.5 rounded-full cursor-pointer hover:bg-linen/80 transition active:scale-90"
                                title="İptal Et"
                              >
                                <X size={14} />
                              </button>
                            </div>
                          ) : (
                            /* CATEGORY DISPLAY ROW */
                            <div className="flex justify-between items-center w-full">
                              <div className="flex items-center gap-3">
                                <div className="w-[42px] h-[42px] bg-white border border-ash rounded-xl flex items-center justify-center text-lg select-none">
                                  📁
                                </div>
                                <div>
                                  <h4 className="text-[14px] font-sans font-bold text-ink leading-tight">
                                    {cat.name}
                                  </h4>
                                  <span className="text-[11px] font-sans text-graphite font-semibold mt-1 block">
                                    {cat.slug} • {cat._count?.pdfs || 0} adet PDF dökümanı
                                  </span>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => {
                                    setEditingCatId(cat.id);
                                    setEditCatName(cat.name);
                                  }}
                                  className="p-2 bg-white border border-ash hover:border-stone rounded-full text-ink hover:-translate-y-0.5 transition cursor-pointer"
                                  title="Kategoriyi Düzenle"
                                >
                                  <Edit3 size={14} />
                                </button>
                                <button
                                  onClick={() => handleDeleteCategory(cat.id)}
                                  className="p-2 bg-white border border-ash hover:border-red-400 hover:text-red-500 rounded-full text-ink hover:-translate-y-0.5 transition cursor-pointer"
                                  title="Kategoriyi Sil"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
