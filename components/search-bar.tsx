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
  placeholder = "PDF ara...",
}: SearchBarProps) {
  return (
    <div className="relative w-full mt-[18px]">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-stone">
        <Search size={18} />
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-linen rounded-[14px] py-3.5 pl-11 pr-10 border-2 border-transparent focus:border-stone outline-none font-sans font-medium text-ink transition duration-200"
        placeholder={placeholder}
      />

      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute inset-y-0 right-4 flex items-center text-stone hover:text-ink transition cursor-pointer"
          aria-label="Aramayı temizle"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
