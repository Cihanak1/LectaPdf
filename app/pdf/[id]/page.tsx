import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookOpen, Clock, Download, Eye, Tag } from "lucide-react";
import { prisma } from "@/lib/prisma";
import PdfViewer from "@/components/pdf-viewer";
import PdfCard from "@/components/pdf-card";

interface PdfPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PdfPage({ params }: PdfPageProps) {
  const { id } = await params;

  // 1. Load active PDF and increment view atomically
  let pdf;
  try {
    pdf = await prisma.pdf.update({
      where: { id },
      data: { views: { increment: 1 } },
      include: { category: true },
    });
  } catch (error) {
    // If update fails because record doesn't exist, we fall back to null
    pdf = null;
  }

  if (!pdf || pdf.deletedAt || !pdf.published) {
    notFound();
  }

  // 2. Fetch similar PDFs in the same category (up to 3, excluding current)
  const similarPdfs = await prisma.pdf.findMany({
    where: {
      categoryId: pdf.categoryId,
      id: { not: pdf.id },
      published: true,
      deletedAt: null,
    },
    include: {
      category: true,
    },
    take: 3,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-0 py-8 md:py-[60px]">
      {/* BACK BUTTON */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-ink hover:text-[#ff4500] font-sans font-semibold text-[15px] mb-6 md:mb-8 transition duration-200"
      >
        <ArrowLeft size={16} />
        Kütüphaneye Geri Dön
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* PDF VIEWER COLUMN */}
        <div className="lg:col-span-2">
          <PdfViewer id={pdf.id} pdfUrl={pdf.pdfUrl} title={pdf.title} />
        </div>

        {/* METADATA SIDE PANEL */}
        <div className="bg-white rounded-[32px] p-6 shadow-scrapbook border border-ash/40 space-y-6 relative overflow-hidden admin-panel-pattern">
          {/* Sticky note tape accent */}
          <div className="absolute top-2 left-1/3 w-20 h-6 bg-periwinkle/40 border-b border-dashed border-ink/5 rotate-[-2deg] z-30 select-none opacity-80" style={{ clipPath: "polygon(0% 0%, 5% 100%, 95% 100%, 100% 0%)" }} />

          {/* Decorative scrapbook corner overlay */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-marigold/10 rounded-bl-[80px] pointer-events-none" />

          <div className="relative z-10">
            <span className="bg-periwinkle/30 text-ink font-sans font-bold text-[11px] px-3 py-1 rounded-full uppercase tracking-wider">
              {pdf.category.name}
            </span>
            <h2 className="font-serif text-[28px] sm:text-[34px] leading-tight font-normal text-ink mt-3 tracking-tight">
              {pdf.title}
            </h2>
          </div>

          {pdf.description && (
            <div className="border-t border-ash/60 pt-4 relative z-10">
              <h4 className="text-ink font-bold font-sans text-[13px] uppercase tracking-wider mb-2">
                Açıklama
              </h4>
              <p className="text-graphite text-[14px] leading-relaxed font-sans font-medium">
                {pdf.description}
              </p>
            </div>
          )}

          <div className="border-t border-ash/60 pt-4 space-y-3 font-sans text-[14px] font-semibold text-graphite relative z-10">
            <h4 className="text-ink font-bold text-[13px] uppercase tracking-wider mb-2">
              Döküman İstatistikleri
            </h4>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-stone font-medium">
                <Eye size={16} /> Görüntülenme
              </span>
              <span className="text-ink">{pdf.views} Kez</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-stone font-medium">
                <Download size={16} /> İndirme Sayısı
              </span>
              <span className="text-ink">{pdf.downloads} Kez</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-stone font-medium">
                <Tag size={16} /> Kategori
              </span>
              <span className="text-ink">{pdf.category.name}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-stone font-medium">
                <Clock size={16} /> Yüklenme Tarihi
              </span>
              <span className="text-ink">
                {new Date(pdf.createdAt).toLocaleDateString("tr-TR", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>

          <div className="pt-4 relative z-10">
            <a
              href={`/api/pdfs/${pdf.id}/download`}
              target="_blank"
              className="w-full bg-ink text-white font-sans text-[15px] font-bold py-3.5 rounded-full inline-flex items-center justify-center gap-2 hover:-translate-y-0.5 hover:shadow-scrapbook-hover transition duration-200 cursor-pointer"
            >
              <Download size={18} />
              PDF Dökümanını İndir
            </a>
          </div>
        </div>
      </div>

      {/* RECOMMENDED SECTION */}
      {similarPdfs.length > 0 && (
        <section className="mt-[80px] border-t border-ash/60 pt-12">
          <div className="mb-8">
            <strong className="text-[#ff4500] font-sans text-[14px] font-bold uppercase tracking-wider flex items-center gap-2">
              <BookOpen size={16} />
              Benzer Önerilenler
            </strong>
            <h3 className="font-serif text-[32px] sm:text-[38px] leading-tight font-normal text-ink mt-2 tracking-tight">
              Bunlar da ilgini çekebilir
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {similarPdfs.map((similar) => (
              <div key={similar.id} className="bg-white rounded-[26px] p-5 shadow-scrapbook border border-ash/40 flex flex-col justify-between h-full">
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="bg-periwinkle/30 text-ink text-[11px] font-sans font-bold px-2 py-0.5 rounded-md">
                      {similar.category.name}
                    </span>
                    <span className="text-[12px] text-stone font-sans font-medium flex items-center gap-1">
                      <Eye size={12} /> {similar.views}
                    </span>
                  </div>
                  <h4 className="font-serif text-[18px] font-bold text-ink line-clamp-1 mb-2">
                    {similar.title}
                  </h4>
                  {similar.description && (
                    <p className="text-graphite text-[13px] line-clamp-2 leading-relaxed font-sans mb-4">
                      {similar.description}
                    </p>
                  )}
                </div>
                <div className="flex gap-2 border-t border-ash/40 pt-4 mt-auto">
                  <Link
                    href={`/pdf/${similar.id}`}
                    className="flex-1 bg-ink text-white font-sans text-[13px] font-bold py-2 rounded-full text-center hover:opacity-90 transition"
                  >
                    Oku
                  </Link>
                  <a
                    href={`/api/pdfs/${similar.id}/download`}
                    className="flex-1 bg-white text-ink border border-ash text-[13px] font-bold py-2 rounded-full text-center hover:bg-linen transition"
                  >
                    İndir
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
