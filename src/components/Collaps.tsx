import React, { useState } from "react"; // 1. WAJIB TAMBAH REACT
import { ChevronDown } from "lucide-react";

interface CollapsProps {
  title: string;
  description: string;
}

export const Collaps: React.FC<CollapsProps> = ({ title, description }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // Mengubah border-r-6 menjadi border-r-[6px] agar valid
    <div className="border-gray-400 border-4 rounded-md shadow-md border-r-[6px] border-r-red-600 overflow-hidden mb-4">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        // Memperbaiki 'intems-center' menjadi 'items-center'
        className="cursor-pointer w-full px-4 py-3 flex items-center gap-4 bg-white hover:bg-gray-50 transition-colors"
      >
        <div className="p-2 bg-gray-200 rounded">
          <ChevronDown
            size={20}
            className={`text-gray-600 transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </div>
        {/* Mengubah warna text-gray-400 ke gray-800 agar lebih terbaca */}
        <span className="text-lg font-semibold text-gray-800 text-left flex-1">
          {title}
        </span>
      </button>

      {isOpen && (
        <div className="px-4 py-4 bg-gray-100 border-t border-gray-200">
          <p className="text-gray-700 leading-relaxed">{description}</p>
        </div>
      )}
    </div>
  );
};

export default Collaps;