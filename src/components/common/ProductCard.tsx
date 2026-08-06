"use client";

import React, { useState } from "react";
import { Product } from "@/data/products";
import { useCartStore } from "@/store/useCartStore";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
  onOpenQuickView?: (product: Product) => void;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenQuickView,
  className = "",
}) => {
  const { addItem } = useCartStore();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, 1);
    setIsAdded(true);
    toast.success(`Added "${product.name}" to cart!`, {
      description: `Rs. ${product.price.toLocaleString("en-IN")}.00 • Pure 925 Silver`,
      icon: "🛍️",
    });

    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <div
      onClick={() => onOpenQuickView && onOpenQuickView(product)}
      className={`group cursor-pointer flex flex-col justify-between ${className}`}
    >
      <div>
        {/* Product Image Box */}
        <div className="relative w-full aspect-square rounded-[18px] sm:rounded-[22px] overflow-hidden bg-[#F7F4F2] border border-[#EFE8E4] shadow-xs group-hover:shadow-md transition-all duration-300">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
          />

          {/* Quick View Hover Badge */}
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="px-3.5 py-1.5 bg-white/95 backdrop-blur-md text-[#5C061D] text-[10px] sm:text-xs font-semibold rounded-full shadow-md hover:bg-white transition-colors">
              Quick View
            </span>
          </div>
        </div>

        {/* Title & Pricing */}
        <div className="pt-2.5 pb-1 text-left space-y-0.5">
          <h3 className="text-xs sm:text-sm font-medium text-[#1D1D1D] group-hover:text-[#5C061D] transition-colors line-clamp-1">
            {product.name}
          </h3>

          <div className="flex flex-wrap items-baseline gap-1.5 text-[11px] sm:text-xs">
            <span className="font-bold text-[#5C061D]">
              Rs. {product.price.toLocaleString("en-IN")}.00
            </span>
            {product.originalPrice && (
              <span className="text-[#888888] line-through text-[10px] sm:text-xs">
                Rs. {product.originalPrice.toLocaleString("en-IN")}.00
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Add to Cart Brand Burgundy Button */}
      <div className="pt-1.5">
        <button
          onClick={handleAddToCart}
          className={`w-full py-2.5 px-3 text-[11px] sm:text-xs font-bold tracking-wide rounded-[8px] sm:rounded-[10px] transition-all duration-200 shadow-xs cursor-pointer ${
            isAdded
              ? "bg-green-700 text-white"
              : "bg-[#5C061D] text-white hover:bg-[#7A0A28] active:scale-[0.98]"
          }`}
        >
          {isAdded ? "Added to cart" : "Add to cart"}
        </button>
      </div>
    </div>
  );
};
