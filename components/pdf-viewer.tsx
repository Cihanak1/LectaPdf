"use client";

import { useState, useEffect, useRef } from "react";
import {
  ZoomIn,
  ZoomOut,
  Download,
  FileText,
  Printer,
  Maximize2,
  Minimize2,
  Loader2,
  Expand,
  Info,
} from "lucide-react";

interface PdfViewerProps {
  id: string;
  pdfUrl: string;
  title: string;
}

export default function PdfViewer({ id, pdfUrl, title }: PdfViewerProps) {
  const [loading, setLoading] = useState(true);
  const [zoom, setZoom] = useState(100);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // Record view counts in database asynchronously on mount
    fetch(`/api/pdfs/${id}?view=true`)
      .then((res) => res.json())
      .catch((err) => console.error("Error tracking view:", err));

    // Handle fullscreen state change listeners
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [id]);

  const handleZoomIn = () => {
    if (zoom < 200) setZoom(zoom + 20);
  };

  const handleZoomOut = () => {
    if (zoom > 60) setZoom(zoom - 20);
  };

  const handlePrint = () => {
    if (iframeRef.current) {
      try {
        iframeRef.current.contentWindow?.focus();
        iframeRef.current.contentWindow?.print();
      } catch (err) {
        // Fallback for cross-origin if needed
        const printWindow = window.open(pdfUrl, "_blank");
        if (printWindow) {
          printWindow.focus();
          printWindow.print();
        }
      }
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  // Safe and untruncated analytics download handler
  const handleDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    // Open in a new tab so the active page state is completely preserved
    window.open(`/api/pdfs/${id}/download`, "_blank");
  };

  return (
    <div
      ref={containerRef}
      id="pdf-viewer-container"
      className={`relative w-full rounded-[32px] p-6 sm:p-8 bg-[#fdfaf6] border-2 border-ash/40 shadow-scrapbook overflow-hidden flex flex-col transition-all duration-300 ${
        isFullscreen ? "h-screen rounded-none p-4 sm:p-6 bg-canvas" : "h-[80vh] md:h-[82vh]"
      }`}
    >
      {/* 1. SCROLL READING PROGRESS INDICATOR */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#f3eae0] z-40 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-marigold via-[#ff4500] to-periwinkle transition-all duration-300 rounded-r-full"
          style={{ width: `${loading ? 15 : 100}%` }}
        />
      </div>

      {/* 2. ATMOSPHERIC SCRAPBOOK COLLAGE ELEMENTS */}
      {!isFullscreen && (
        <>
          {/* Top Washi Tape Accents */}
          <div
            className="absolute top-3 left-[15%] w-24 h-7 bg-marigold/40 border-b border-dashed border-ink/5 rotate-[-3deg] z-30 opacity-80 backdrop-blur-[0.5px] select-none"
            style={{ clipPath: "polygon(0% 0%, 5% 100%, 95% 100%, 100% 0%)" }}
          />
          <div
            className="absolute top-2.5 right-[18%] w-28 h-6.5 bg-mint/40 border-b border-dashed border-ink/5 rotate-[4deg] z-30 opacity-80 backdrop-blur-[0.5px] select-none"
            style={{ clipPath: "polygon(5% 0%, 0% 100%, 100% 100%, 95% 0%)" }}
          />
          {/* Floating subtle details */}
          <div className="absolute bottom-20 left-4 w-12 h-12 bg-periwinkle/15 rounded-full z-10 pointer-events-none select-none blur-sm" />
          <div className="absolute top-1/3 right-4 w-16 h-8 bg-mint/10 rounded-3xl rotate-[25deg] z-10 pointer-events-none select-none blur-xs" />
        </>
      )}

      {/* 3. PREMIUM READER BOARD HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#f3eae0] pb-4 mb-5 relative z-20">
        <div className="flex items-center gap-3">
          <div className="w-[48px] h-[48px] rounded-2xl bg-periwinkle/30 text-ink flex items-center justify-center font-bold text-lg select-none shadow-[rgba(0,0,0,0.03)_0px_2px_8px_0px]">
            📖
          </div>
          <div>
            <h1 className="font-serif text-[18px] sm:text-[20px] font-bold text-ink leading-snug line-clamp-1 max-w-[280px] sm:max-w-md">
              {title}
            </h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[12px] text-graphite font-sans font-medium">LectaPdf Okuyucu</span>
              <span className="text-[10px] bg-white border border-ash px-1.5 py-0.5 rounded text-stone font-bold uppercase tracking-wider">
                Immersive Workspace
              </span>
            </div>
          </div>
        </div>

        {/* Responsive info details */}
        <div className="hidden sm:flex items-center gap-2 text-[12px] font-sans font-bold text-stone">
          <Info size={14} />
          <span>Farklı sayfa görünümleri için fare tekerleğini veya yön tuşlarını kullanın.</span>
        </div>
      </div>

      {/* 4. ELEVATED TACTILE PDF CANVAS PANEL */}
      <div className="flex-1 bg-white rounded-2xl relative overflow-hidden border border-ash/40 shadow-[rgba(0,0,0,0.02)_0px_20px_40px_0px,rgba(0,0,0,0.04)_0px_4px_12px_0px] flex flex-col z-20">
        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#fdfaf6]/95 z-30">
            <Loader2 className="animate-spin text-ink mb-4" size={36} />
            <h3 className="font-serif text-xl font-bold text-ink mb-1">Döküman Yükleniyor</h3>
            <p className="text-[12px] text-graphite font-sans font-medium">Estetik okuma alanı hazırlanıyor...</p>
          </div>
        )}

        {/* Dynamic Shadow Depth Overlays */}
        <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/5 to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-black/5 to-transparent pointer-events-none z-10" />

        {/* Embedded Iframe Container */}
        <iframe
          ref={iframeRef}
          src={`${pdfUrl}#zoom=${zoom}&toolbar=0&navpanes=0`}
          title={title}
          className="w-full h-full border-none z-20 relative bg-white transition-opacity duration-300"
          onLoad={() => setLoading(false)}
        />
      </div>

      {/* 5. GLASSMORPHIC FLOATING ACTION CONTROL TOOLBAR */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 w-max max-w-[90%] sm:max-w-xl transition-all duration-300 hover:scale-[1.02]">
        <div className="bg-ink/90 backdrop-blur-md rounded-full px-5 py-3 flex items-center justify-between gap-4 sm:gap-6 shadow-[rgba(0,0,0,0.15)_0px_15px_30px_0px,rgba(255,255,255,0.05)_0px_1px_0px_0px_inset]">
          {/* Zoom controls */}
          <div className="flex items-center gap-1 border-r border-white/10 pr-4">
            <button
              onClick={handleZoomOut}
              disabled={zoom <= 60}
              className="p-1.5 text-ash/80 hover:text-white hover:bg-white/10 rounded-full disabled:opacity-40 disabled:hover:bg-transparent transition cursor-pointer"
              title="Uzaklaştır"
            >
              <ZoomOut size={16} />
            </button>
            <span className="text-[12px] font-sans font-bold text-white/90 w-11 text-center select-none">
              %{zoom}
            </span>
            <button
              onClick={handleZoomIn}
              disabled={zoom >= 200}
              className="p-1.5 text-ash/80 hover:text-white hover:bg-white/10 rounded-full disabled:opacity-40 disabled:hover:bg-transparent transition cursor-pointer"
              title="Yakınlaştır"
            >
              <ZoomIn size={16} />
            </button>
          </div>

          {/* Core tools */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handlePrint}
              className="p-2 text-ash/80 hover:text-white hover:bg-white/10 rounded-full transition cursor-pointer"
              title="Yazdır"
            >
              <Printer size={16} />
            </button>

            <button
              onClick={toggleFullscreen}
              className="p-2 text-ash/80 hover:text-white hover:bg-white/10 rounded-full transition cursor-pointer"
              title={isFullscreen ? "Küçült" : "Tam Ekran Yap"}
            >
              {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>

            <a
              href={`/api/pdfs/${id}/download`}
              onClick={handleDownload}
              className="bg-white text-ink font-sans text-[13px] font-extrabold px-4.5 py-2 rounded-full inline-flex items-center gap-1.5 shadow-sm hover:bg-[#fffcf9] hover:-translate-y-0.5 transition duration-200 cursor-pointer"
              title="Dosyayı İndir"
            >
              <Download size={14} className="stroke-[2.5]" />
              <span className="hidden sm:inline">İndir</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
