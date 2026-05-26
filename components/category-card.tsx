"use client";

import { motion } from "framer-motion";

interface CategoryCardProps {
  name: string;
  icon?: string;
  count?: number;
  isSelected?: boolean;
  onClick?: () => void;
}

export default function CategoryCard({
  name,
  icon = "📘",
  count = 0,
  isSelected = false,
  onClick,
}: CategoryCardProps) {
  // Map standard category names to corresponding emojis if not provided
  const getIcon = (catName: string) => {
    switch (catName.toLowerCase()) {
      case "ders notları":
      case "ders-notlari":
        return "📚";
      case "kişisel gelişim":
      case "kisisel-gelisim":
        return "🧠";
      case "yazılım":
      case "yazilim":
        return "💻";
      case "tasarım":
      case "tasarim":
        return "🎨";
      default:
        return icon;
    }
  };

  return (
    <motion.button
      initial={{ opacity: 0, y: 15, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -5, boxShadow: "rgba(0,0,0,0.06) 0px 10px 20px 0px" }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 360, damping: 25 }}
      onClick={onClick}
      className={`text-left w-full relative overflow-hidden bg-white p-[30px] rounded-[26px] shadow-scrapbook cursor-pointer border-2 transition-colors duration-250 ease-in-out ${
        isSelected ? "border-ink" : "border-transparent"
      }`}
    >
      {/* Decorative top-right circle */}
      <div className="absolute w-[120px] h-[120px] bg-mint rounded-full -top-10 -right-[30px] opacity-[0.35] pointer-events-none" style={{ width: "120px", height: "120px" }}></div>

      <div className="category-icon text-[32px] mb-[18px] select-none">
        {getIcon(name)}
      </div>

      <h3 className="font-serif text-[22px] text-ink font-semibold mb-3 tracking-tight">
        {name}
      </h3>

      <p className="text-graphite text-[14px] leading-relaxed font-sans font-medium flex justify-between items-center">
        <span>{count} adet döküman</span>
        {isSelected && <span className="text-[12px] bg-ink text-white px-2 py-0.5 rounded-full font-sans">Aktif</span>}
      </p>
    </motion.button>
  );
}
