"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  UploadCloud,
  X,
  Plus,
  ArrowLeft,
  Sparkles,
  CheckCircle,
  Tag,
  Calendar,
} from "lucide-react";
import { toast } from "sonner";

export function AddProductClient() {
  const router = useRouter();

  const [images, setImages] = useState<string[]>([
    "/category-cards/necklaces.png",
    "/category-cards/earrings.png",
    "/category-cards/rings.png",
    "/category-cards/bangles.png",
  ]);

  const [tags, setTags] = useState<string[]>([
    "Gold",
    "Floral",
    "Necklace",
    "Wedding",
    "Traditional",
  ]);
  const [tagInput, setTagInput] = useState("");

  const [badges, setBadges] = useState({
    featured: true,
    bestseller: true,
    newArrival: false,
    trending: false,
    dealOfDay: false,
  });

  const [codAllowed, setCodAllowed] = useState(true);

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Product Published Successfully!", {
      description: "Gold Floral Necklace is now live in store.",
      icon: "✨",
    });
    router.push("/admin/products");
  };

  return (
    <form onSubmit={handlePublish} className="space-y-6">
      
      {/* ─── HEADER BAR (Matches 2nd image products-addnewproducts page design.jpg) ─── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1D1D] tracking-wide">
            Add New Product
          </h1>
          <p className="text-xs text-[#6E5D57] mt-1 font-sans">
            Fill in the details below to add a new product to your store.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/admin/products"
            className="px-4 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-semibold text-[#1D1D1D] hover:bg-[#FFF9F8] transition-colors shadow-2xs"
          >
            Cancel
          </Link>
          <button
            type="button"
            onClick={() => toast.info("Draft Saved")}
            className="px-4 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-semibold text-[#1D1D1D] hover:bg-[#FFF9F8] transition-colors shadow-2xs cursor-pointer"
          >
            Save as Draft
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#E5C158] hover:bg-[#D4AF37] text-[#160408] font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#160408]" />
            <span>Save & Publish</span>
          </button>
        </div>
      </div>

      {/* ─── MAIN FORM GRID ─────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: IMAGES, PRICING, TAGS (6 Cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Product Images Card */}
          <div className="bg-white border border-[#E8D8D3] rounded-2xl p-5 space-y-4 shadow-2xs">
            <div>
              <h3 className="text-sm font-serif font-bold text-[#1D1D1D]">
                Product Images <span className="text-red-500">*</span>
              </h3>
              <p className="text-xs text-[#6E5D57] mt-0.5">
                Upload high quality images of your product.
              </p>
            </div>

            {/* Dropzone */}
            <div className="border-2 border-dashed border-[#E8D8D3] bg-[#FFF9F8] rounded-2xl p-6 text-center space-y-2 hover:border-[#D4AF37] transition-colors cursor-pointer">
              <UploadCloud className="w-8 h-8 text-[#5C061D] mx-auto" />
              <p className="text-xs font-semibold text-[#1D1D1D]">
                Drag & drop images here or <span className="text-[#5C061D] font-bold underline">click to browse</span>
              </p>
              <p className="text-[10px] text-[#888888]">PNG, JPG, WEBP up to 5MB each</p>
            </div>

            {/* Uploaded Thumbnails Grid */}
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 pt-1">
              {images.map((img, i) => (
                <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-[#E8D8D3] group bg-[#FFF9F8]">
                  <img src={img} alt="Thumb" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                    className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity shadow-xs"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}

              <div className="aspect-square rounded-xl border border-dashed border-[#E8D8D3] bg-[#FFF9F8] flex flex-col items-center justify-center text-[#6E5D57] hover:text-[#5C061D] hover:border-[#5C061D] transition-colors cursor-pointer">
                <Plus className="w-5 h-5" />
                <span className="text-[9px] font-bold mt-1">Add More</span>
              </div>
            </div>

            <p className="text-[10px] text-[#888888]">Upload up to 10 images</p>
          </div>

          {/* Pricing & Inventory Card */}
          <div className="bg-white border border-[#E8D8D3] rounded-2xl p-5 space-y-4 shadow-2xs">
            <h3 className="text-sm font-serif font-bold text-[#1D1D1D]">
              Pricing & Inventory
            </h3>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Selling Price (₹) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  defaultValue="54,900"
                  className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Sale Price (₹)
                </label>
                <input
                  type="text"
                  defaultValue="45,900"
                  className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  MRP (₹)
                </label>
                <input
                  type="text"
                  defaultValue="61,000"
                  className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Discount (%)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    defaultValue="16.39"
                    className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
                  />
                  <span className="absolute right-3 top-2 text-xs text-[#888888]">%</span>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Stock Quantity <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  defaultValue={42}
                  className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Low Stock Alert
                </label>
                <input
                  type="number"
                  defaultValue={10}
                  className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Stock Status
                </label>
                <select className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#15803D] font-bold outline-none cursor-pointer">
                  <option>• In Stock</option>
                  <option>• Out of Stock</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  SKU Barcode
                </label>
                <input
                  type="text"
                  defaultValue="8906123456789"
                  className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-mono text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Weight (gm)
                </label>
                <input
                  type="text"
                  defaultValue="22.50"
                  className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
                />
              </div>
            </div>
          </div>

          {/* Product Tags Card */}
          <div className="bg-white border border-[#E8D8D3] rounded-2xl p-5 space-y-3 shadow-2xs">
            <div>
              <h3 className="text-sm font-serif font-bold text-[#1D1D1D]">
                Product Tags
              </h3>
              <p className="text-xs text-[#6E5D57] mt-0.5">
                Add tags to make your product easier to find.
              </p>
            </div>

            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleAddTag}
              placeholder="Enter tags and press Enter"
              className="w-full px-3.5 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] placeholder:text-[#888888] focus:outline-none focus:border-[#5C061D]"
            />

            <div className="flex flex-wrap gap-2 pt-1">
              {tags.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 bg-[#FDF2F4] text-[#A3183F] border border-[#F9A8D4]/40 text-xs font-bold rounded-lg flex items-center gap-1.5"
                >
                  <span>{t}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(t)}
                    className="hover:text-red-600 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: BASIC INFO, ATTRIBUTES, BADGES & STATUS (6 Cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Basic Information Card */}
          <div className="bg-white border border-[#E8D8D3] rounded-2xl p-5 space-y-4 shadow-2xs">
            <h3 className="text-sm font-serif font-bold text-[#1D1D1D]">
              Basic Information
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  defaultValue="Gold Floral Necklace"
                  required
                  className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1 flex justify-between">
                  <span>Short Description</span>
                  <span className="text-[#888888] text-[9px]">47/150</span>
                </label>
                <input
                  type="text"
                  defaultValue="Elegant gold necklace with floral design."
                  className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  SKU <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  defaultValue="VYSH-NK-001"
                  required
                  className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-mono text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
                />
                <span className="text-[9px] text-[#888888] block mt-0.5">Unique Stock Keeping Unit</span>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Category <span className="text-red-500">*</span>
                </label>
                <select className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] outline-none cursor-pointer">
                  <option>Necklaces</option>
                  <option>Earrings</option>
                  <option>Rings</option>
                  <option>Pendants</option>
                  <option>Bangles</option>
                </select>

                <div className="mt-2">
                  <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                    Collection
                  </label>
                  <select className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] outline-none cursor-pointer">
                    <option>Floral Collection</option>
                    <option>Royal Heritage Rakhi</option>
                    <option>Pearl Collection</option>
                    <option>Divine 925 Silver</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1 flex justify-between">
                <span>Detailed Description <span className="text-red-500">*</span></span>
                <span className="text-[#888888] text-[9px]">103/1000</span>
              </label>
              <textarea
                rows={3}
                defaultValue="A beautifully crafted gold necklace with intricate floral patterns, perfect for weddings and special occasions."
                className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
              />
            </div>
          </div>

          {/* Product Attributes Card */}
          <div className="bg-white border border-[#E8D8D3] rounded-2xl p-5 space-y-4 shadow-2xs">
            <h3 className="text-sm font-serif font-bold text-[#1D1D1D]">
              Product Attributes
            </h3>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Metal Type <span className="text-red-500">*</span>
                </label>
                <select className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] outline-none cursor-pointer">
                  <option>Gold</option>
                  <option>Silver (925)</option>
                  <option>Platinum</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Purity <span className="text-red-500">*</span>
                </label>
                <select className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] outline-none cursor-pointer">
                  <option>22K (916)</option>
                  <option>18K (750)</option>
                  <option>925 Sterling</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Finish
                </label>
                <select className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] outline-none cursor-pointer">
                  <option>Glossy</option>
                  <option>Matte</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Gender
                </label>
                <select className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] outline-none cursor-pointer">
                  <option>Women</option>
                  <option>Men</option>
                  <option>Unisex</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Occasion
                </label>
                <select className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] outline-none cursor-pointer">
                  <option>Wedding</option>
                  <option>Festive</option>
                  <option>Daily Wear</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Age Group
                </label>
                <select className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] outline-none cursor-pointer">
                  <option>Adult</option>
                  <option>Kids</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Stone Type
                </label>
                <select className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] outline-none cursor-pointer">
                  <option>Cubic Zirconia</option>
                  <option>Diamond</option>
                  <option>Ruby</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Stone Color
                </label>
                <select className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] outline-none cursor-pointer">
                  <option>White</option>
                  <option>Ruby Red</option>
                  <option>Emerald Green</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                  Adjustable
                </label>
                <div className="flex items-center gap-2 pt-1.5">
                  <input
                    type="checkbox"
                    className="accent-[#5C061D] w-4 h-4 rounded cursor-pointer"
                  />
                  <span className="text-xs text-[#6E5D57]">No</span>
                </div>
              </div>
            </div>
          </div>

          {/* Badges, Status & COD Card */}
          <div className="bg-white border border-[#E8D8D3] rounded-2xl p-5 space-y-4 shadow-2xs">
            <div>
              <h3 className="text-sm font-serif font-bold text-[#1D1D1D]">
                Product Badges
              </h3>
              <p className="text-xs text-[#6E5D57] mt-0.5">
                Select badges to highlight your product.
              </p>
            </div>

            {/* Checkboxes */}
            <div className="flex flex-wrap gap-4 text-xs text-[#1D1D1D]">
              <label className="flex items-center gap-2 cursor-pointer font-medium">
                <input
                  type="checkbox"
                  checked={badges.featured}
                  onChange={(e) => setBadges({ ...badges, featured: e.target.checked })}
                  className="accent-[#5C061D] w-4 h-4 rounded"
                />
                <span>Featured</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer font-medium">
                <input
                  type="checkbox"
                  checked={badges.bestseller}
                  onChange={(e) => setBadges({ ...badges, bestseller: e.target.checked })}
                  className="accent-[#5C061D] w-4 h-4 rounded"
                />
                <span>Bestseller</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer font-medium">
                <input
                  type="checkbox"
                  checked={badges.newArrival}
                  onChange={(e) => setBadges({ ...badges, newArrival: e.target.checked })}
                  className="accent-[#5C061D] w-4 h-4 rounded"
                />
                <span>New Arrival</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer font-medium">
                <input
                  type="checkbox"
                  checked={badges.trending}
                  onChange={(e) => setBadges({ ...badges, trending: e.target.checked })}
                  className="accent-[#5C061D] w-4 h-4 rounded"
                />
                <span>Trending</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer font-medium">
                <input
                  type="checkbox"
                  checked={badges.dealOfDay}
                  onChange={(e) => setBadges({ ...badges, dealOfDay: e.target.checked })}
                  className="accent-[#5C061D] w-4 h-4 rounded"
                />
                <span>Deal of the Day</span>
              </label>
            </div>

            {/* Status, Visibility & Publish Date */}
            <div className="pt-3 border-t border-[#E8D8D3] space-y-3">
              <h3 className="text-sm font-serif font-bold text-[#1D1D1D]">
                Product Status
              </h3>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                    Status
                  </label>
                  <select className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#15803D] font-bold outline-none cursor-pointer">
                    <option>• Active</option>
                    <option>• Draft</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                    Visibility
                  </label>
                  <select className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] outline-none cursor-pointer">
                    <option>Visible</option>
                    <option>Hidden</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                    Publish Date
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      defaultValue="May 21, 2025"
                      className="w-full px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
                    />
                    <Calendar className="w-3.5 h-3.5 text-[#888888] absolute right-3 top-2.5 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>

            {/* COD Toggle */}
            <div className="pt-3 border-t border-[#E8D8D3] flex items-center justify-between">
              <div>
                <span className="block text-xs font-bold text-[#1D1D1D]">
                  Allow Cash on Delivery
                </span>
                <span className="text-[10px] text-[#6E5D57]">
                  Enable if this product is eligible for COD
                </span>
              </div>
              <input
                type="checkbox"
                checked={codAllowed}
                onChange={(e) => setCodAllowed(e.target.checked)}
                className="accent-[#5C061D] w-5 h-5 rounded cursor-pointer"
              />
            </div>
          </div>

        </div>

      </div>

    </form>
  );
}
