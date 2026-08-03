"use client";

import React, { useState, useEffect } from "react";
import { PRODUCTS, Product } from "@/data/products";
import { useCartStore } from "@/store/useCartStore";
import { Star, ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

interface BestSellersSliderProps {
  onOpenQuickView?: (product: Product) => void;
}

export const BestSellersSlider: React.FC<BestSellersSliderProps> = ({ onOpenQuickView }) => {
  const { addItem } = useCartStore();
  const bestSellers = PRODUCTS.filter((p) => p.isBestseller || p.rating >= 4.9);
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = 4;

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % (bestSellers.length - visibleCount + 1));
  };

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? 0 : prev - 1));
  };

  const visibleItems = bestSellers.slice(startIndex, startIndex + visibleCount);

  return (
    <section id="bestsellers" className="py-20 bg-white border-b border-[#F0E2DE]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#C9A227]">
              CUSTOMER FAVORITES
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#5C061D] mt-1">
              Best Sellers
            </h2>
            <p className="text-sm text-[#6E5D57] mt-2">
              Our highest-rated pure silver Rakhis and royal jewellery pieces.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={startIndex === 0}
              className="p-3 rounded-full border border-[#E8D8D3] text-[#5C061D] hover:bg-[#FFF9F8] disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
              aria-label="Previous Products"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              disabled={startIndex >= bestSellers.length - visibleCount}
              className="p-3 rounded-full border border-[#E8D8D3] text-[#5C061D] hover:bg-[#FFF9F8] disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
              aria-label="Next Products"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Product Slider Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleItems.map((product) => (
            <div
              key={product.id}
              onClick={() => onOpenQuickView && onOpenQuickView(product)}
              className="bg-[#FFF9F8] rounded-[20px] p-4 border border-[#F0E2DE] hover:border-[#C9A227]/50 hover:shadow-luxury transition-all duration-300 group cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative w-full h-[220px] rounded-xl overflow-hidden mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-1 text-[9px] font-bold uppercase rounded-md bg-[#5C061D] text-[#C9A227]">
                    Top Rated
                  </span>
                </div>

                <h3 className="text-base font-serif font-bold text-[#1D1D1D] group-hover:text-[#5C061D] transition-colors line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-xs text-[#6E5D57] mt-0.5">{product.category}</p>

                {/* Stars */}
                <div className="flex items-center gap-1 mt-2">
                  <Star className="w-3.5 h-3.5 fill-[#C9A227] text-[#C9A227]" />
                  <span className="text-xs font-bold text-[#1D1D1D]">
                    {product.rating}
                  </span>
                  <span className="text-[11px] text-[#6E5D57]">
                    ({product.reviewsCount})
                  </span>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-4 pt-3 border-t border-[#E8D8D3] flex items-center justify-between">
                <span className="text-base font-bold text-[#5C061D]">
                  ₹{product.price}
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addItem(product, 1);
                    toast.success(`Added ${product.name} to cart!`);
                  }}
                  className="p-2.5 rounded-lg bg-[#5C061D] text-white hover:bg-[#7A0A28] transition-colors"
                  aria-label="Add to Cart"
                >
                  <ShoppingBag className="w-4 h-4 text-[#C9A227]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
