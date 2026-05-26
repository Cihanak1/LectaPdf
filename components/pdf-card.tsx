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

const getCategoryStyles = (slug: string) => {
  switch (slug) {
    case "edebiyat":
      return {
        bgBadge: "bg-[#e0f7f6] text-[#0d6e6b] border-[#d4af37]",
        fromColor: "from-[#fffdfa]",
        toColor: "to-[#fff3e7]",
        borderColor: "border-[#d4af37]",
        accentColor: "border-[#d4af37]/75",
      };
    case "ders-notlari":
      return {
        bgBadge: "bg-[#edf2ff] text-[#3b5bdb] border-[#b8caf5]",
        fromColor: "from-[#fffdfa]",
        toColor: "to-[#f0f4ff]",
        borderColor: "border-[#b8caf5]",
        accentColor: "border-[#b8caf5]/75",
      };
    case "kisisel-gelisim":
      return {
        bgBadge: "bg-[#fffbeb] text-[#b45309] border-[#fde99b]",
        fromColor: "from-[#fffdfa]",
        toColor: "to-[#fffde6]",
        borderColor: "border-[#fde99b]",
        accentColor: "border-[#fde99b]/75",
      };
    case "yazilim":
      return {
        bgBadge: "bg-[#e8f5e9] text-[#2e7d32] border-[#9bd8a9]",
        fromColor: "from-[#fffdfa]",
        toColor: "to-[#f4fff6]",
        borderColor: "border-[#9bd8a9]",
        accentColor: "border-[#9bd8a9]/75",
      };
    case "tasarim":
      return {
        bgBadge: "bg-[#faf5ff] text-[#6b21a8] border-[#d6bcfa]",
        fromColor: "from-[#fffdfa]",
        toColor: "to-[#faf5ff]",
        borderColor: "border-[#d6bcfa]",
        accentColor: "border-[#d6bcfa]/75",
      };
    default:
      return {
        bgBadge: "bg-[#f1f3f5] text-[#495057] border-[#dee2e6]",
        fromColor: "from-[#fffdfa]",
        toColor: "to-[#f8f9fa]",
        borderColor: "border-[#dee2e6]",
        accentColor: "border-[#dee2e6]/75",
      };
  }
};

export default function PdfCard({
  id,
  title,
  category,
  pdfUrl,
  views = 0,
  downloads = 0,
  description,
}: PdfCardProps) {
  const { bgBadge, fromColor, toColor, borderColor, accentColor } = getCategoryStyles(category.slug);

  // Check if title is generic (same as category name) and there is a specific description
  const isGenericTitle = title.toLowerCase() === category.name.toLowerCase();
  const displayTitle = isGenericTitle && description ? description : title;
  const displayDescription = isGenericTitle ? "" : description;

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
        {/* PARCHMENT ICON CONTAINER WITH CATEGORY ACCENTS */}
        <div className={`w-[62px] h-[62px] min-w-[62px] rounded-[20px] bg-gradient-to-br ${fromColor} ${toColor} border-2 ${borderColor} flex items-center justify-center text-[26px] select-none shadow-md overflow-hidden relative group`}>
          {/* Elegant gold corner filigree detail accents */}
          <div className={`absolute top-1 left-1 w-1.5 h-1.5 border-t border-l ${accentColor}`} />
          <div className={`absolute top-1 right-1 w-1.5 h-1.5 border-t border-r ${accentColor}`} />
          <div className={`absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l ${accentColor}`} />
          <div className={`absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r ${accentColor}`} />
          
          <span className="relative z-10 filter drop-shadow-[0_2px_4px_rgba(212,175,55,0.2)] transform group-hover:scale-110 transition-transform duration-300">📜</span>
          <div className="absolute inset-0 bg-[#d4af37]/5 pointer-events-none" />
        </div>

        {/* INFO COLUMN */}
        <div className="pdf-info flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {/* Styled category tag with distinct colors */}
            <span className={`border px-3 py-1 rounded-full text-[11px] font-sans font-extrabold uppercase tracking-widest shadow-sm ${bgBadge}`}>
              {category.name}
            </span>
          </div>

          <h3 className="text-[20px] font-sans font-extrabold text-[#1c1c1a] leading-snug line-clamp-1 mb-2">
            {displayTitle}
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
          {displayDescription && (
            <p className="text-[#41413f] text-[13.5px] font-sans font-medium mt-2 leading-relaxed max-w-[500px]">
              {displayDescription}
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
