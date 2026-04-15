import React from "react";

// Kita gunakan nama interface yang standar
interface CardProductProps {
  className?: string;
  children: React.ReactNode; // Ini WAJIB ada agar tag <h3>, <p>, dll di App.tsx bisa masuk
}

const CardProduct: React.FC<CardProductProps> = ({ children, className }) => {
  return (
    // Kita gabungkan style bawaan dengan className yang dikirim dari App.tsx
    <div className={`border-gray-400 border-2 rounded-md shadow-md p-6 bg-white ${className}`}>
      {children}
    </div>
  );
};

export default CardProduct;