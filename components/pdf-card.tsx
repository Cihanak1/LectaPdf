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
  // Generate harmonious background colors matching categories
  const getCategoryStyles = (slug: string) => {
    switch (slug) {
      case "ders-notlari":
        return { bg: "bg-periwinkle", emoji: "📘" };
      case "kisisel-gelisim":
        return { bg: "bg-marigold", emoji: "🧠" };
      case "yazilim":
        return { bg: "bg-mint", emoji: "💻" };
      case "tasarim":
        return { bg: "bg-periwinkle", emoji: "🎨" };
      default:
        return { bg: "bg-ash", emoji: "📄" };
    }
  };

  const { bg, emoji } = getCategoryStyles(category.slug);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      whileHover={{ y: -3, boxShadow: "rgba(0,0,0,0.06) 0px 8px 16px 0px" }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 380, damping: 26 }}
      className="bg-linen rounded-[22px] p-5 mb-[18px] flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center border border-ash/20 relative z-10"
    >
      <div className="flex gap-4 items-center w-full sm:w-auto">
        {/* ICON CONTAINER */}
        <div className={`w-[58px] h-[58px] min-w-[58px] rounded-[18px] ${bg} flex items-center justify-center text-[22px] select-none shadow-sm`}>
          {emoji}
        </div>

        {/* INFO */}
        <div className="pdf-info flex-1">
          <h3 className="text-[18px] font-sans font-semibold text-ink leading-snug line-clamp-1 mb-1">
            {title}
          </h3>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-graphite text-[13px] font-sans font-medium">
            <span className="bg-white/60 px-2 py-0.5 rounded-md text-[11px] border border-ash/40">
              {category.name}
            </span>
            <span className="flex items-center gap-1">
              <Eye size={13} className="text-stone" /> {views} izlenme
            </span>
            <span className="flex items-center gap-1">
              <Download size={12} className="text-stone" /> {downloads} indirme
            </span>
          </div>
          {description && (
            <p className="text-stone text-[12px] mt-1.5 leading-relaxed line-clamp-1 max-w-[450px]">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex gap-2.5 w-full sm:w-auto justify-end">
        <Link
          href={`/pdf/${id}`}
          className="bg-ink text-white font-sans text-[14px] font-semibold py-2.5 px-4.5 rounded-full inline-flex items-center gap-1.5 hover:opacity-90 active:scale-95 transition-all cursor-pointer shadow-sm"
        >
          <Eye size={14} />
          Görüntüle
        </Link>

        <a
          href={`/api/pdfs/${id}/download`}
          target="_blank"
          className="bg-white text-ink border border-ash font-sans text-[14px] font-semibold py-2.5 px-4.5 rounded-full inline-flex items-center gap-1.5 hover:bg-linen/80 active:scale-95 transition-all cursor-pointer shadow-sm"
        >
          <Download size={14} />
          İndir
        </a>
      </div>
    </motion.div>
  );
}
