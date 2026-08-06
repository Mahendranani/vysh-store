"use client";

import React, { useState } from "react";
import { ADMIN_CATEGORIES, AdminCategory } from "@/data/adminMockData";
import {
  Search,
  Plus,
  Upload,
  Filter,
  RotateCcw,
  Eye,
  Edit,
  Trash2,
  Folder,
  CheckCircle,
  EyeOff,
  Grid,
  GripVertical,
} from "lucide-react";
import { toast } from "sonner";

export function CategoriesClient() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const filteredCategories = ADMIN_CATEGORIES.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      (c.description && c.description.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus =
      statusFilter === "All Status" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      
      {/* ─── HEADER BAR (Matches product-categories page design.jpg) ───────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1D1D] tracking-wide">
            Categories
          </h1>
          <p className="text-xs text-[#6E5D57] mt-1 font-sans">
            Organize your products into categories for better management and navigation.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => toast.info("Exporting categories CSV...")}
            className="px-4 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-semibold text-[#1D1D1D] hover:bg-[#FFF9F8] transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#5C061D]" />
            <span>Export</span>
          </button>

          <button
            onClick={() => toast.success("Create Category Modal Opened")}
            className="px-4.5 py-2.5 bg-[#E5C158] hover:bg-[#D4AF37] text-[#160408] font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#160408]" />
            <span>Add New Category</span>
          </button>
        </div>
      </div>

      {/* ─── TOP 4 STAT METRIC CARDS (Matches Image 2 Exactly) ──────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Total Categories</span>
            <div className="w-7 h-7 rounded-xl bg-[#FDF2F4] text-[#5C061D] flex items-center justify-center">
              <Folder className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">16</div>
          <span className="text-[10px] text-[#6E5D57]">All Categories</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Active Categories</span>
            <div className="w-7 h-7 rounded-xl bg-[#F0FDF4] text-green-600 flex items-center justify-center">
              <CheckCircle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">14</div>
          <span className="text-[10px] text-green-600 font-semibold">Published</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Inactive Categories</span>
            <div className="w-7 h-7 rounded-xl bg-[#FFF7ED] text-orange-600 flex items-center justify-center">
              <EyeOff className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">2</div>
          <span className="text-[10px] text-[#6E5D57]">Unpublished</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Total Products</span>
            <div className="w-7 h-7 rounded-xl bg-[#F5F0FF] text-purple-600 flex items-center justify-center">
              <Grid className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">842</div>
          <span className="text-[10px] text-[#6E5D57]">Across all categories</span>
        </div>
      </div>

      {/* ─── SEARCH & FILTER TOOLBAR ────────────────────────────────────────── */}
      <div className="bg-white border border-[#E8D8D3] rounded-2xl p-3.5 sm:p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <div className="relative min-w-[240px] flex-1">
            <Search className="w-4 h-4 text-[#888888] absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search categories..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] placeholder:text-[#888888] focus:outline-none focus:border-[#5C061D]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
          >
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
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
              setStatusFilter("All Status");
            }}
            className="px-3 py-2 text-xs font-semibold text-[#6E5D57] hover:text-[#5C061D] flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* ─── DATA TABLE VIEW (Matches Image 2 product-categories page design.jpg) ─ */}
      <div className="bg-white border border-[#E8D8D3] rounded-2xl overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F6] text-[10px] uppercase font-bold text-[#6E5D57] border-b border-[#E8D8D3]">
              <tr>
                <th className="py-3 px-3 w-8"></th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Description</th>
                <th className="py-3 px-3 text-center">Products</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-center">Display Order</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E2DE]">
              {filteredCategories.map((cat, index) => (
                <tr key={cat.id} className="hover:bg-[#FFF9F8] transition-colors group">
                  {/* Grip Drag Handle */}
                  <td className="py-3.5 px-2 text-[#888888] cursor-grab">
                    <GripVertical className="w-4 h-4 text-[#888888]" />
                  </td>

                  {/* Category Thumbnail & Title */}
                  <td className="py-3.5 px-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#FAF8F6] p-1 flex items-center justify-center border border-[#E8D8D3] shrink-0 shadow-2xs">
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="font-bold text-[#1D1D1D] group-hover:text-[#5C061D] transition-colors text-sm">
                        {cat.name}
                      </span>
                    </div>
                  </td>

                  {/* Description */}
                  <td className="py-3.5 px-3 text-[#6E5D57] max-w-xs truncate">
                    {cat.description || "Curated jewellery collection."}
                  </td>

                  {/* Products Count */}
                  <td className="py-3.5 px-3 text-center font-semibold text-[#1D1D1D] font-sans tabular-nums">
                    {cat.productsCount}
                  </td>

                  {/* Status Badge */}
                  <td className="py-3.5 px-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                        cat.status === "Active"
                          ? "bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]/40"
                          : "bg-[#FEE2E2] text-[#B91C1C] border border-[#FCA5A5]/40"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full fill-current" />
                      <span>{cat.status}</span>
                    </span>
                  </td>

                  {/* Display Order Box */}
                  <td className="py-3.5 px-3 text-center">
                    <span className="inline-block px-3 py-1 bg-[#FAF8F6] border border-[#E8D8D3] rounded-lg font-bold text-xs text-[#1D1D1D]">
                      {cat.displayOrder || index + 1}
                    </span>
                  </td>

                  {/* Action Buttons */}
                  <td className="py-3.5 px-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => toast.info(`Viewing ${cat.name}`)}
                        className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => toast.info(`Editing ${cat.name}`)}
                        className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                        title="Edit Category"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => toast.error(`Deleted ${cat.name}`)}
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

        {/* ─── PAGINATION BAR (Matches Image 2 Exactly) ────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border-t border-[#E8D8D3] text-xs text-[#6E5D57] bg-white">
          <span>Showing 1 to 8 of 16 categories</span>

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
            <button className="px-2.5 py-1 bg-white border border-[#E8D8D3] rounded-lg text-[#6E5D57] hover:text-[#1D1D1D] cursor-pointer">
              Next ›
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
