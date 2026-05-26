"use client";

import { useState, useEffect } from "react";
import { ZoomIn, ZoomOut, Download, FileText, Printer, Maximize2, Loader2 } from "lucide-react";

interface PdfViewerProps {
  id: string;
  pdfUrl: string;
  title: string;
}

export default function PdfViewer({ id, pdfUrl, title }: PdfViewerProps) {
  const [loading, setLoading] = useState(true);
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    // Record view counts in database
    fetch(`/api/pdfs/${id}?view=true`)
      .then((res) => res.json())
      .catch((err) => console.error("Error tracking view:", err));
  }, [id]);

  const handleZoomIn = () => {
    if (zoom < 200) setZoom(zoom + 25);
  };

  const handleZoomOut = () => {
    if (zoom > 50) setZoom(zoom - 25);
  };

  const handlePrint = () => {
    const printWindow = window.open(pdfUrl, "_blank");
    if (printWindow) {
      printWindow.focus();
      printWindow.print();
    }
  };

  return (
    <div className="bg-white rounded-3xl p-5 shadow-scrapbook border border-ash/40 relative overflow-hidden flex flex-col h-[75vh]">
      {/* DECORATIVE OVERLAY GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-tr from-mint/5 via-transparent to-periwinkle/5 pointer-events-none z-10" />

      {/* CONTROLS */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ash pb-4 mb-4 relative z-20">
        <div className="flex items-center gap-3">
          <div className="bg-periwinkle/30 p-2 rounded-xl text-ink">
            <FileText size={20} />
          </div>
          <div>
            <h1 className="font-serif text-[18px] font-semibold text-ink line-clamp-1 max-w-[280px] sm:max-w-md">
              {title}
            </h1>
            <p className="text-[12px] text-graphite font-sans">Belge Okuyucu</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Zoom Controls */}
          <div className="hidden sm:flex items-center bg-[#f7f7f7] border border-ash rounded-full px-2 py-1">
            <button
              onClick={handleZoomOut}
              disabled={zoom <= 50}
              className="p-1.5 hover:bg-white rounded-full text-ink disabled:opacity-40 transition cursor-pointer"
              title="Uzaklaştır"
            >
              <ZoomOut size={16} />
            </button>
            <span className="text-[13px] font-sans font-bold w-12 text-center text-ink select-none">
              %{zoom}
            </span>
            <button
              onClick={handleZoomIn}
              disabled={zoom >= 200}
              className="p-1.5 hover:bg-white rounded-full text-ink disabled:opacity-40 transition cursor-pointer"
              title="Yakınlaştır"
            >
              <ZoomIn size={16} />
            </button>
          </div>

          {/* Action Tools */}
          <button
            onClick={handlePrint}
            className="p-2.5 bg-[#f7f7f7] border border-ash rounded-full text-ink hover:bg-white transition cursor-pointer"
            title="Yazdır"
          >
            <Printer size={16} />
          </button>

          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 bg-[#f7f7f7] border border-ash rounded-full text-ink hover:bg-white transition cursor-pointer"
            title="Yeni Sekmede Aç"
          >
            <Maximize2 size={16} />
          </a>

          <a
            href={`/api/pdfs/${id}/download`}
            className="bg-ink text-white font-sans text-[14px] font-semibold py-2 px-4 rounded-full flex items-center gap-1.5 hover:-translate-y-0.5 hover:shadow-scrapbook-hover transition duration-200"
          >
            <Download size={14} />
            <span className="hidden sm:inline">İndir</span>
          </a>
        </div>
      </div>

      {/* VIEWER AREA */}
      <div className="flex-1 bg-[#efefef] rounded-2xl relative overflow-hidden border border-ash">
        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#fff3e7]/90 z-30">
            <Loader2 className="animate-spin text-ink mb-3" size={32} />
            <p className="font-serif text-lg text-ink">Sayfa Yükleniyor...</p>
            <p className="text-[12px] text-graphite font-sans">Lütfen bekleyin</p>
          </div>
        )}

        <iframe
          src={`${pdfUrl}#zoom=${zoom}`}
          title={title}
          className="w-full h-full border-none z-20 relative"
          onLoad={() => setLoading(false)}
        />
      </div>
    </div>
  );
}
