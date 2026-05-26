"use client";

import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = "Aramak istediğiniz PDF...",
}: SearchBarProps) {
  return (
    <div className="relative w-full mt-[18px]">
      {/* Gold detailed magnifying glass icon */}
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-[#d4af37]">
        <Search size={19} className="stroke-[2.5] filter drop-shadow-[0_1px_2px_rgba(212,175,55,0.2)]" />
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-[#fdfdfd] rounded-[16px] py-3.5 pl-12 pr-10 border-2 border-ash/60 focus:border-[#d4af37] outline-none font-sans font-bold text-[#1c1c1a] transition duration-200 placeholder:text-stone-500/80 shadow-sm"
        placeholder={placeholder}
      />

      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute inset-y-0 right-4 flex items-center text-stone hover:text-[#1c1c1a] transition cursor-pointer animate-fade-in"
          aria-label="Aramayı temizle"
        >
          <X size={16} className="stroke-[2.5]" />
        </button>
      )}
    </div>
  );
}
