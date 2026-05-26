"use client";

import Link from "next/link";
import { Download, Eye } from "lucide-react";
import { motion } from "framer-motion";

interface PdfCardProps {
  id: string;
  title: string;
  category: {
    name: string;
    slug: string;
  };
  pdfUrl: string;
  views?: number;
  downloads?: number;
  description?: string | null;
}

export default function PdfCard({
  id,
  title,
  category,
  pdfUrl,
  views = 0,
  downloads = 0,
  description,
}: PdfCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      whileHover={{ y: -3, boxShadow: "rgba(3,3,2,0.05) 0px 8px 24px 0px" }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 380, damping: 26 }}
      className="bg-[#fffdfc] rounded-[24px] p-5.5 mb-[18px] flex flex-col md:flex-row justify-between gap-4 items-start md:items-center border border-ash/40 relative z-10 shadow-sm"
    >
      <div className="flex gap-4 items-start sm:items-center w-full md:w-auto">
        {/* PARCHMENT ICON CONTAINER WITH GOLD ACCENTS */}
        <div className="w-[62px] h-[62px] min-w-[62px] rounded-[20px] bg-gradient-to-br from-[#fffdfa] to-[#fff3e7] border-2 border-[#d4af37] flex items-center justify-center text-[26px] select-none shadow-md overflow-hidden relative group">
          {/* Elegant gold corner filigree detail accents */}
          <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-[#d4af37]/75" />
          <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-[#d4af37]/75" />
          <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-[#d4af37]/75" />
          <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-[#d4af37]/75" />
          
          <span className="relative z-10 filter drop-shadow-[0_2px_4px_rgba(212,175,55,0.2)] transform group-hover:scale-110 transition-transform duration-300">📜</span>
          <div className="absolute inset-0 bg-[#d4af37]/5 pointer-events-none" />
        </div>

        {/* INFO COLUMN */}
        <div className="pdf-info flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {/* Soft turquoise background with a gold border */}
            <span className="bg-[#e0f7f6] text-[#0d6e6b] border border-[#d4af37] px-3 py-1 rounded-full text-[11px] font-sans font-extrabold uppercase tracking-widest shadow-sm">
              {category.name}
            </span>
          </div>

          <h3 className="text-[20px] font-sans font-extrabold text-[#1c1c1a] leading-snug line-clamp-1 mb-2">
            {title}
          </h3>

          {/* Expanded & Clear Stats with Large Numbers */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[#5a5a57] text-[13.5px] font-sans font-semibold mb-1">
            <span className="flex items-center gap-1.5">
              <Eye size={16} className="text-[#d4af37] stroke-[2.5] filter drop-shadow-[0_1px_1px_rgba(212,175,55,0.15)]" />
              <strong className="text-[#1c1c1a] font-extrabold text-[15px]">{views}</strong> Görüntüleme
            </span>
            <span className="flex items-center gap-1.5">
              <Download size={15} className="text-[#d4af37] stroke-[2.5] filter drop-shadow-[0_1px_1px_rgba(212,175,55,0.15)]" />
              <strong className="text-[#1c1c1a] font-extrabold text-[15px]">{downloads}</strong> İndirme
            </span>
          </div>

          {/* Subtitle/Description relocated here, highly readable sans-serif */}
          {description && (
            <p className="text-[#41413f] text-[13.5px] font-sans font-medium mt-2 leading-relaxed max-w-[500px]">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* CHARCOAL & GOLD ACTION BUTTONS */}
      <div className="flex gap-2.5 w-full md:w-auto justify-end md:self-center">
        {/* Dark Charcoal Oval with Gold Text & Gold Eye Icon */}
        <Link
          href={`/pdf/${id}`}
          className="bg-[#1c1c1a] text-[#d4af37] border border-[#1c1c1a] font-sans text-[14px] font-extrabold py-3 px-6 rounded-full inline-flex items-center gap-2 hover:bg-[#2c2c29] hover:border-[#2c2c29] transition-all shadow-md active:scale-95 cursor-pointer"
        >
          <Eye size={15} className="text-[#d4af37] stroke-[2.5]" />
          Görüntüle
        </Link>

        {/* Open Oval with Dark Charcoal border & Dark Download Icon */}
        <a
          href={`/api/pdfs/${id}/download`}
          target="_blank"
          className="bg-transparent text-[#1c1c1a] border-2 border-[#1c1c1a] font-sans text-[14px] font-extrabold py-2.5 px-5.5 rounded-full inline-flex items-center gap-2 hover:bg-[#1c1c1a]/5 transition-all shadow-sm active:scale-95 cursor-pointer"
        >
          <Download size={15} className="text-[#1c1c1a] stroke-[2.5]" />
          İndir
        </a>
      </div>
    </motion.div>
  );
}
