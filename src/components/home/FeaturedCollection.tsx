"use client";

import React, { useState } from "react";
import { PRODUCTS, Product } from "@/data/products";
import { useCartStore } from "@/store/useCartStore";
import { toast } from "sonner";

interface FeaturedCollectionProps {
  onOpenQuickView?: (product: Product) => void;
  budgetFilter?: number | null;
  categoryFilter?: string | null;
  onClearCategoryFilter?: () => void;
}

export const FeaturedCollection: React.FC<FeaturedCollectionProps> = ({
  onOpenQuickView,
  budgetFilter,
  categoryFilter,
  onClearCategoryFilter,
}) => {
  const { addItem } = useCartStore();
  const [addedIds, setAddedIds] = useState<string[]>([]);

  // Filter products based on budget or category selection
  let filtered = PRODUCTS;

  if (budgetFilter) {
    filtered = filtered.filter((p) => p.price <= budgetFilter);
  }

  if (categoryFilter) {
    filtered = filtered.filter(
      (p) => p.category.toLowerCase() === categoryFilter.toLowerCase()
    );
  }

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, 1);
    setAddedIds((prev) => [...prev, product.id]);
    toast.success(`Added "${product.name}" to cart!`, {
      description: `Rs. ${product.price.toLocaleString("en-IN")}.00 • Pure 925 Silver`,
      icon: "🛍️",
    });

    setTimeout(() => {
      setAddedIds((prev) => prev.filter((id) => id !== product.id));
    }, 2000);
  };

  return (
    <section id="featured" className="py-8 sm:py-16 bg-[#FFF9F8]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Section Heading */}
        <div className="text-center mb-6 sm:mb-12">
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#1D1D1D]">
            {categoryFilter ? `${categoryFilter} Collection` : "Featured Products"}
          </h2>

          {/* Active Category / Budget Filter Pill */}
          {(categoryFilter || budgetFilter) && (
            <div className="mt-3 flex items-center justify-center gap-2">
              {categoryFilter && (
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#5C061D] text-white text-xs font-bold rounded-full shadow-xs">
                  <span>Category: {categoryFilter}</span>
                  {onClearCategoryFilter && (
                    <button
                      onClick={onClearCategoryFilter}
                      className="text-[#C9A227] hover:text-white underline ml-1 cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              )}

              {budgetFilter && (
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#5C061D] text-white text-xs font-bold rounded-full shadow-xs">
                  <span>Under ₹{budgetFilter}</span>
                  <button
                    onClick={() => window.location.reload()}
                    className="text-[#C9A227] hover:text-white underline ml-1 cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 2-Columns Grid on Mobile, 4-Columns on Desktop */}
        {filtered.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-[#F0E2DE] max-w-md mx-auto">
            <p className="text-sm text-[#6E5D57] font-medium">
              No products found in {categoryFilter || "this selection"}.
            </p>
            {onClearCategoryFilter && (
              <button
                onClick={onClearCategoryFilter}
                className="mt-3 px-4 py-2 bg-[#5C061D] text-white text-xs font-bold rounded-full"
              >
                View All Products
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
            {filtered.map((product) => {
              const isAdded = addedIds.includes(product.id);

              return (
                <div
                  key={product.id}
                  onClick={() => onOpenQuickView && onOpenQuickView(product)}
                  className="group cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    {/* Image Container Box */}
                    <div className="relative w-full aspect-[4/5] rounded-[16px] sm:rounded-[20px] overflow-hidden bg-[#FFF9F8] border border-[#F0E2DE] shadow-xs group-hover:shadow-md transition-all duration-300">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
                      />

                      {/* Quick View Hover Badge */}
                      <div className="absolute inset-0 bg-[#5C061D]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md text-[#5C061D] text-[10px] sm:text-xs font-bold rounded-full shadow-md">
                          Quick View
                        </span>
                      </div>
                    </div>

                    {/* Title & Price Details */}
                    <div className="pt-2 pb-1 text-left space-y-0.5">
                      <h3 className="text-xs sm:text-sm font-semibold text-[#1D1D1D] group-hover:text-[#5C061D] transition-colors line-clamp-1">
                        {product.name}
                      </h3>

                      <div className="flex flex-wrap items-baseline gap-1 sm:gap-2 text-[11px] sm:text-xs">
                        <span className="font-bold text-[#1D1D1D]">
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

                  {/* Full-width Add to Cart Button */}
                  <div className="pt-1">
                    <button
                      onClick={(e) => handleAddToCart(product, e)}
                      className={`w-full py-2 sm:py-3 px-2 sm:px-4 text-[10px] sm:text-xs font-bold tracking-wide rounded-[8px] sm:rounded-[12px] transition-all duration-200 shadow-sm ${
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
            })}
          </div>
        )}
      </div>
    </section>
  );
};
