"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ADMIN_PRODUCTS, AdminProduct } from "@/data/adminMockData";
import {
  Search,
  Plus,
  Download,
  Upload,
  Filter,
  RotateCcw,
  Eye,
  Edit,
  Copy,
  Trash2,
  List,
  Grid,
  ChevronLeft,
  ChevronRight,
  Package,
  Tag,
  Sparkles,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";

export function ProductsClient() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [collectionFilter, setCollectionFilter] = useState("All Collections");
  const [stockFilter, setStockFilter] = useState("Stock Status");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filteredProducts = ADMIN_PRODUCTS.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      categoryFilter === "All Categories" || p.category === categoryFilter;
    const matchesStock =
      stockFilter === "Stock Status" ||
      (stockFilter === "In Stock" && p.stock > 0) ||
      (stockFilter === "Out of Stock" && p.stock === 0);
    return matchesSearch && matchesCategory && matchesStock;
  });

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredProducts.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredProducts.map((p) => p.id));
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // Helper function for category pill badge colors matching products-allproducts page design.jpg
  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case "Necklaces":
        return "bg-[#FDF2F4] text-[#A3183F] border border-[#F9A8D4]/40";
      case "Earrings":
        return "bg-[#F5F0FF] text-[#7E22CE] border border-[#D8B4FE]/40";
      case "Rings":
        return "bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]/40";
      case "Pendants":
        return "bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]/40";
      case "Bangles":
        return "bg-[#FDF2F8] text-[#BE185D] border border-[#FBCFE8]/40";
      case "Bracelets":
        return "bg-[#FDF2F4] text-[#A3183F] border border-[#F9A8D4]/40";
      case "Anklets":
        return "bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]/40";
      default:
        return "bg-gray-100 text-gray-700 border border-gray-200";
    }
  };

  return (
    <div className="space-y-6">
      
      {/* ─── HEADER & ACTION BUTTONS (Matches products-allproducts page design.jpg) ─── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1D1D] tracking-wide">
            Products
          </h1>
          <p className="text-xs text-[#6E5D57] mt-1 font-sans">
            Manage your all products, inventory and details from here.
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <button
            onClick={() => toast.info("Exporting products CSV...")}
            className="px-4 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-semibold text-[#1D1D1D] hover:bg-[#FFF9F8] transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#5C061D]" />
            <span>Export</span>
          </button>

          <button
            onClick={() => toast.info("Import modal opened")}
            className="px-4 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-semibold text-[#1D1D1D] hover:bg-[#FFF9F8] transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#5C061D]" />
            <span>Import</span>
          </button>

          <Link
            href="/admin/products/add"
            className="px-4.5 py-2.5 bg-[#E5C158] hover:bg-[#D4AF37] text-[#160408] font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#160408]" />
            <span>Add New Product</span>
          </Link>
        </div>
      </div>

      {/* ─── 5 STAT CARDS ROW (Matches Image 1 Exactly) ────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        {[
          {
            label: "Total Products",
            count: 842,
            change: "↑ 8.4% vs last 7 days",
            color: "text-green-600",
            iconBg: "bg-[#FDF2F4] text-[#5C061D]",
            icon: Package,
          },
          {
            label: "Active Products",
            count: 780,
            change: "↑ 7.6% vs last 7 days",
            color: "text-green-600",
            iconBg: "bg-[#F0FDF4] text-green-600",
            icon: Tag,
          },
          {
            label: "Out of Stock",
            count: 23,
            change: "↓ 3.2% vs last 7 days",
            color: "text-red-600",
            iconBg: "bg-[#FFF7ED] text-orange-600",
            icon: AlertCircle,
          },
          {
            label: "Featured Products",
            count: 156,
            change: "↑ 12.7% vs last 7 days",
            color: "text-green-600",
            iconBg: "bg-[#F5F0FF] text-purple-600",
            icon: Sparkles,
          },
          {
            label: "New Arrivals",
            count: 54,
            change: "↑ 5.3% vs last 7 days",
            color: "text-green-600",
            iconBg: "bg-[#EFF6FF] text-blue-600",
            icon: TrendingUp,
          },
        ].map((item, idx) => {
          const StatIcon = item.icon;
          return (
            <div
              key={idx}
              className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-2 relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#6E5D57]">
                  {item.label}
                </span>
                <div
                  className={`w-7 h-7 rounded-xl flex items-center justify-center ${item.iconBg}`}
                >
                  <StatIcon className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="text-2xl font-bold font-serif text-[#1D1D1D]">
                {item.count}
              </div>

              <div className={`text-[11px] font-semibold ${item.color}`}>
                {item.change}
              </div>
            </div>
          );
        })}
      </div>

      {/* ─── SEARCH & FILTER TOOLBAR (Matches Image 1 Exactly) ──────────────── */}
      <div className="bg-white border border-[#E8D8D3] rounded-2xl p-3.5 sm:p-4 shadow-2xs space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          
          {/* Search Input & Dropdowns */}
          <div className="flex flex-wrap items-center gap-2 flex-1">
            <div className="relative min-w-[220px] flex-1">
              <Search className="w-4 h-4 text-[#888888] absolute left-3 top-2.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by product name, SKU..."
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
              <option>Pendants</option>
              <option>Bangles</option>
              <option>Bracelets</option>
              <option>Anklets</option>
            </select>

            <select
              value={collectionFilter}
              onChange={(e) => setCollectionFilter(e.target.value)}
              className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
            >
              <option>All Collections</option>
              <option>Floral Collection</option>
              <option>Earring Collection</option>
              <option>Ring Collection</option>
              <option>Divine Collection</option>
            </select>

            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
            >
              <option>Stock Status</option>
              <option>In Stock</option>
              <option>Out of Stock</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
            >
              <option>All Status</option>
              <option>Active</option>
              <option>Draft</option>
            </select>

            <button
              onClick={() => toast.info("Filter modal")}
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
                setStockFilter("Stock Status");
                setStatusFilter("All Status");
              }}
              className="px-3 py-2 text-xs font-semibold text-[#6E5D57] hover:text-[#5C061D] flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {/* List vs Grid Toggle Tabs */}
          <div className="flex items-center gap-1 bg-[#FAF8F6] p-1 rounded-xl border border-[#E8D8D3] shrink-0">
            <button
              onClick={() => setViewMode("list")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === "list"
                  ? "bg-[#5C061D] text-white shadow-2xs"
                  : "text-[#6E5D57] hover:text-[#1D1D1D]"
              }`}
            >
              <List className="w-4 h-4" />
              <span>Product List</span>
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-[#5C061D] text-white shadow-2xs"
                  : "text-[#6E5D57] hover:text-[#1D1D1D]"
              }`}
            >
              <Grid className="w-4 h-4" />
              <span>Product Grid</span>
            </button>
          </div>

        </div>

        {/* ─── DATA TABLE VIEW (Matches Image 1 Exactly) ────────────────────── */}
        {viewMode === "list" ? (
          <div className="overflow-x-auto rounded-xl border border-[#E8D8D3]">
            <table className="w-full text-left text-xs bg-white">
              <thead className="bg-[#FAF8F6] text-[10px] uppercase font-bold text-[#6E5D57] border-b border-[#E8D8D3]">
                <tr>
                  <th className="py-3 px-3">
                    <input
                      type="checkbox"
                      checked={
                        selectedIds.length === filteredProducts.length &&
                        filteredProducts.length > 0
                      }
                      onChange={toggleSelectAll}
                      className="accent-[#5C061D] w-4 h-4 rounded cursor-pointer"
                    />
                  </th>
                  <th className="py-3 px-3">PRODUCT</th>
                  <th className="py-3 px-3">SKU</th>
                  <th className="py-3 px-3">CATEGORY</th>
                  <th className="py-3 px-3">PRICE</th>
                  <th className="py-3 px-3">SALE PRICE</th>
                  <th className="py-3 px-3">STOCK</th>
                  <th className="py-3 px-3">STATUS</th>
                  <th className="py-3 px-3">TAGS</th>
                  <th className="py-3 px-3 text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0E2DE]">
                {filteredProducts.map((prod) => (
                  <tr
                    key={prod.id}
                    className="hover:bg-[#FFF9F8] transition-colors group"
                  >
                    <td className="py-3.5 px-3">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(prod.id)}
                        onChange={() => toggleSelectOne(prod.id)}
                        className="accent-[#5C061D] w-4 h-4 rounded cursor-pointer"
                      />
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#FAF8F6] p-1 flex items-center justify-center border border-[#E8D8D3] shrink-0 shadow-2xs">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <h4 className="font-bold text-[#1D1D1D] group-hover:text-[#5C061D] transition-colors truncate max-w-[160px]">
                            {prod.name}
                          </h4>
                          <span className="text-[10px] text-[#6E5D57]">
                            {prod.collection}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 font-mono font-semibold text-[#6E5D57] text-[11px]">
                      {prod.sku}
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${getCategoryBadgeClass(
                          prod.category
                        )}`}
                      >
                        {prod.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 font-medium text-[#888888] line-through">
                      ₹{prod.price.toLocaleString("en-IN")}
                    </td>
                    <td className="py-3.5 px-3 font-bold text-[#A3183F]">
                      ₹{prod.salePrice.toLocaleString("en-IN")}
                    </td>
                    <td className="py-3.5 px-3 font-semibold">
                      <span
                        className={
                          prod.stock === 0
                            ? "text-red-600 font-bold"
                            : "text-green-700"
                        }
                      >
                        {prod.stock}
                      </span>
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                          prod.status === "Active"
                            ? "bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]/40"
                            : "bg-[#FEE2E2] text-[#B91C1C] border border-[#FCA5A5]/40"
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full fill-current" />
                        <span>{prod.status}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex flex-wrap gap-1">
                        {prod.tags.map((t) => (
                          <span
                            key={t}
                            className={`px-2 py-0.5 text-[9px] font-bold rounded-md ${
                              t === "Featured"
                                ? "bg-[#FEF3C7] text-[#B45309]"
                                : t === "Bestseller"
                                ? "bg-[#DCFCE7] text-[#15803D]"
                                : "bg-[#DBEAFE] text-[#1E40AF]"
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => toast.info(`Viewing ${prod.name}`)}
                          className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <Link
                          href={`/admin/products/add?edit=${prod.id}`}
                          className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                          title="Edit Product"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          onClick={() => toast.success(`Duplicated ${prod.name}`)}
                          className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                          title="Duplicate"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => toast.error(`Deleted ${prod.name}`)}
                          className="p-1.5 rounded-lg text-[#6E5D57] hover:text-red-600 hover:bg-[#FEF2F2] border border-transparent hover:border-[#FCA5A5] transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* GRID VIEW */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="p-3.5 bg-white border border-[#E8D8D3] rounded-2xl space-y-3 group hover:border-[#5C061D]/40 transition-all shadow-2xs"
              >
                <div className="relative aspect-square rounded-xl overflow-hidden bg-[#FFF9F8] border border-[#E8D8D3]">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2 left-2 px-2.5 py-0.5 bg-[#5C061D] text-white text-[9px] font-bold rounded-full shadow-2xs">
                    {prod.category}
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="font-bold text-[#1D1D1D] text-xs truncate">
                    {prod.name}
                  </h4>
                  <p className="text-[10px] text-[#6E5D57] font-mono">
                    SKU: {prod.sku}
                  </p>
                  <div className="flex items-baseline gap-2 pt-1">
                    <span className="text-sm font-bold text-[#A3183F]">
                      ₹{prod.salePrice.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs text-[#888888] line-through">
                      ₹{prod.price.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ─── PAGINATION BAR (Matches Image 1 Exactly) ────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#E8D8D3] text-xs text-[#6E5D57]">
          <span>Showing 1 to 10 of 842 products</span>

          <div className="flex items-center gap-1.5">
            <button className="px-2.5 py-1 bg-white border border-[#E8D8D3] rounded-lg text-[#6E5D57] hover:text-[#1D1D1D] disabled:opacity-30 cursor-pointer">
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
            <span>...</span>
            <button className="px-3 py-1 bg-white border border-[#E8D8D3] rounded-lg text-[#6E5D57] hover:text-[#1D1D1D] cursor-pointer">
              85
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
