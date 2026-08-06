"use client";

import React, { useState } from "react";
import { ADMIN_PRODUCTS, AdminProduct } from "@/data/adminMockData";
import {
  Search,
  Plus,
  Filter,
  RotateCcw,
  Edit,
  Trash2,
  Package,
  PackageCheck,
  AlertTriangle,
  PackageX,
  IndianRupee,
} from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function InventoryClient() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [collectionFilter, setCollectionFilter] = useState("All Collections");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const filteredProducts = ADMIN_PRODUCTS.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      categoryFilter === "All Categories" || p.category === categoryFilter;
    const matchesCollection =
      collectionFilter === "All Collections" || p.collection === collectionFilter;
    const matchesStatus =
      statusFilter === "All Status" || p.status === statusFilter;
    return matchesSearch && matchesCategory && matchesCollection && matchesStatus;
  });

  return (
    <div className="space-y-6">
      
      {/* ─── HEADER BAR (Matches inventory page design.jpg) ────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1D1D] tracking-wide">
            Inventory
          </h1>
          <p className="text-xs text-[#6E5D57] mt-1 font-sans">
            Track stock levels, availability and manage inventory.
          </p>
        </div>

        <button
          onClick={() => router.push("/admin/products/add")}
          className="px-4.5 py-2.5 bg-[#E5C158] hover:bg-[#D4AF37] text-[#160408] font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4 text-[#160408]" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* ─── TOP 5 STAT METRIC CARDS (Matches Image 2 Exactly) ──────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Total Products</span>
            <div className="w-7 h-7 rounded-xl bg-[#F5F0FF] text-purple-600 flex items-center justify-center">
              <Package className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">842</div>
          <span className="text-[10px] text-[#6E5D57]">All Products</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">In Stock</span>
            <div className="w-7 h-7 rounded-xl bg-[#F0FDF4] text-green-600 flex items-center justify-center">
              <PackageCheck className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">623</div>
          <span className="text-[10px] text-green-600 font-semibold">74.0% of Total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Low Stock</span>
            <div className="w-7 h-7 rounded-xl bg-[#FFF7ED] text-orange-600 flex items-center justify-center">
              <AlertTriangle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">86</div>
          <span className="text-[10px] text-orange-600 font-semibold">10.2% of Total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Out of Stock</span>
            <div className="w-7 h-7 rounded-xl bg-[#FEE2E2] text-red-600 flex items-center justify-center">
              <PackageX className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">48</div>
          <span className="text-[10px] text-red-600 font-semibold">5.7% of Total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Total Inventory Value</span>
            <div className="w-7 h-7 rounded-xl bg-[#EFF6FF] text-blue-600 flex items-center justify-center">
              <IndianRupee className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">₹2,48,75,600</div>
          <span className="text-[10px] text-[#6E5D57]">Stock Value</span>
        </div>
      </div>

      {/* ─── SEARCH & FILTER TOOLBAR ────────────────────────────────────────── */}
      <div className="bg-white border border-[#E8D8D3] rounded-2xl p-3.5 sm:p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <div className="relative min-w-[220px] flex-1">
            <Search className="w-4 h-4 text-[#888888] absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by product name or SKU..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] placeholder:text-[#888888] focus:outline-none focus:border-[#5C061D]"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
          >
            <option>All Categories</option>
            <option>Necklaces</option>
            <option>Earrings</option>
            <option>Rings</option>
            <option>Bangles</option>
            <option>Pendants</option>
            <option>Mangalsutra</option>
            <option>Bracelets</option>
          </select>

          <select
            value={collectionFilter}
            onChange={(e) => setCollectionFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
          >
            <option>All Collections</option>
            <option>New Arrivals</option>
            <option>Festive Collection</option>
            <option>Gold Collection</option>
            <option>Diamond Collection</option>
            <option>Wedding Collection</option>
            <option>Daily Wear</option>
            <option>Temple Collection</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
          >
            <option>All Status</option>
            <option>In Stock</option>
            <option>Low Stock</option>
            <option>Out of Stock</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => toast.info("Filter Modal")}
            className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-semibold text-[#1D1D1D] hover:bg-[#FFF9F8] flex items-center gap-1.5 cursor-pointer"
          >
            <Filter className="w-3.5 h-3.5 text-[#5C061D]" />
            <span>Filters</span>
          </button>

          <button
            onClick={() => {
              setSearch("");
              setCategoryFilter("All Categories");
              setCollectionFilter("All Collections");
              setStatusFilter("All Status");
            }}
            className="px-3 py-2 text-xs font-semibold text-[#6E5D57] hover:text-[#5C061D] flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* ─── DATA TABLE VIEW (Matches Image 2 inventory page design.jpg) ───── */}
      <div className="bg-white border border-[#E8D8D3] rounded-2xl overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F6] text-[10px] uppercase font-bold text-[#6E5D57] border-b border-[#E8D8D3]">
              <tr>
                <th className="py-3 px-3 w-8">
                  <input type="checkbox" className="accent-[#5C061D] w-3.5 h-3.5 rounded" />
                </th>
                <th className="py-3 px-4">Product</th>
                <th className="py-3 px-4">SKU</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Collection</th>
                <th className="py-3 px-4 text-center">Stock</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Stock Value</th>
                <th className="py-3 px-4">Last Updated</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E2DE]">
              {filteredProducts.map((prod) => {
                const stockVal = prod.price * prod.stock;

                return (
                  <tr key={prod.id} className="hover:bg-[#FFF9F8] transition-colors group">
                    
                    {/* Checkbox */}
                    <td className="py-3.5 px-3">
                      <input type="checkbox" className="accent-[#5C061D] w-3.5 h-3.5 rounded cursor-pointer" />
                    </td>

                    {/* Product Thumbnail & Name */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-xl bg-[#FAF8F6] p-1 flex items-center justify-center border border-[#E8D8D3] shrink-0 shadow-2xs">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <h4 className="font-bold text-[#1D1D1D] text-xs group-hover:text-[#5C061D] transition-colors">
                            {prod.name}
                          </h4>
                          <p className="text-[11px] text-[#6E5D57] font-sans tabular-nums">
                            ₹{prod.price.toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* SKU */}
                    <td className="py-3.5 px-4 font-mono font-medium text-[#6E5D57] text-xs">
                      {prod.sku}
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4 text-[#1D1D1D] font-medium text-xs">
                      {prod.category}
                    </td>

                    {/* Collection Pill */}
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold ${
                          prod.collection === "New Arrivals"
                            ? "bg-[#F5F0FF] text-[#7E22CE] border border-[#E9D5FF]"
                            : prod.collection === "Festive Collection"
                            ? "bg-[#FFF7ED] text-[#C2410C] border border-[#FFEDD5]"
                            : prod.collection === "Gold Collection"
                            ? "bg-[#FEF9C3] text-[#A16207] border border-[#FEF08A]"
                            : prod.collection === "Diamond Collection"
                            ? "bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]"
                            : prod.collection === "Wedding Collection"
                            ? "bg-[#FDF2F4] text-[#BE185D] border border-[#F9A8D4]"
                            : prod.collection === "Daily Wear"
                            ? "bg-[#F0FDF4] text-[#15803D] border border-[#86EFAC]"
                            : "bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD]"
                        }`}
                      >
                        {prod.collection}
                      </span>
                    </td>

                    {/* Stock Count */}
                    <td className="py-3.5 px-4 text-center font-bold text-[#1D1D1D] text-xs">
                      {prod.stock}
                    </td>

                    {/* Status Badge */}
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                          prod.stock > 10 || prod.status === "In Stock"
                            ? "bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]/40"
                            : prod.stock > 0 || prod.status === "Low Stock"
                            ? "bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A]/40"
                            : "bg-[#FEE2E2] text-[#B91C1C] border border-[#FCA5A5]/40"
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full fill-current" />
                        <span>
                          {prod.stock === 0
                            ? "Out of Stock"
                            : prod.stock <= 10
                            ? "Low Stock"
                            : "In Stock"}
                        </span>
                      </span>
                    </td>

                    {/* Stock Value */}
                    <td className="py-3.5 px-4 font-bold text-[#1D1D1D] text-xs">
                      ₹{stockVal.toLocaleString("en-IN")}
                    </td>

                    {/* Last Updated */}
                    <td className="py-3.5 px-4 text-[#6E5D57] text-[11px]">
                      {prod.lastUpdated || "06 Aug, 2026 10:30 AM"}
                    </td>

                    {/* Action Buttons */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => toast.info(`Editing ${prod.name}`)}
                          className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                          title="Edit Product"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => toast.error(`Deleted ${prod.name}`)}
                          className="p-1.5 rounded-lg text-[#6E5D57] hover:text-red-600 hover:bg-[#FEF2F2] border border-transparent hover:border-[#FCA5A5] transition-colors"
                          title="Delete Product"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* ─── PAGINATION BAR (Matches Image 2 Exactly) ────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border-t border-[#E8D8D3] text-xs text-[#6E5D57] bg-white">
          <span>Showing 1 to 8 of 842 products</span>

          <div className="flex items-center gap-1.5">
            <button className="px-2.5 py-1 bg-white border border-[#E8D8D3] rounded-lg text-[#6E5D57] disabled:opacity-30">
              ‹ Prev
            </button>
            <button className="px-3 py-1 bg-[#5C061D] text-white font-bold rounded-lg shadow-2xs">
              1
            </button>
            <button className="px-3 py-1 bg-white border border-[#E8D8D3] rounded-lg text-[#6E5D57] hover:text-[#1D1D1D] cursor-pointer">
              2
            </button>
            <button className="px-3 py-1 bg-white border border-[#E8D8D3] rounded-lg text-[#6E5D57] hover:text-[#1D1D1D] cursor-pointer">
              3
            </button>
            <button className="px-3 py-1 bg-white border border-[#E8D8D3] rounded-lg text-[#6E5D57] hover:text-[#1D1D1D] cursor-pointer">
              4
            </button>
            <button className="px-3 py-1 bg-white border border-[#E8D8D3] rounded-lg text-[#6E5D57] hover:text-[#1D1D1D] cursor-pointer">
              5
            </button>
            <span className="text-[#888888] px-1">...</span>
            <button className="px-3 py-1 bg-white border border-[#E8D8D3] rounded-lg text-[#6E5D57] hover:text-[#1D1D1D] cursor-pointer">
              106
            </button>
            <button className="px-2.5 py-1 bg-white border border-[#E8D8D3] rounded-lg text-[#6E5D57] hover:text-[#1D1D1D] cursor-pointer">
              Next ›
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
