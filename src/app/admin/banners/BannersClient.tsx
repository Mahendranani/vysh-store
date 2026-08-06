"use client";

import React, { useState } from "react";
import { ADMIN_BANNERS, AdminBanner } from "@/data/adminMockData";
import {
  Search,
  Plus,
  Filter,
  RotateCcw,
  Eye,
  Edit,
  Trash2,
  Image as ImageIcon,
  CheckCircle,
  EyeOff,
  Monitor,
  Smartphone,
} from "lucide-react";
import { toast } from "sonner";

export function BannersClient() {
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("All Locations");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [deviceFilter, setDeviceFilter] = useState("All Devices");

  const filteredBanners = ADMIN_BANNERS.filter((b) => {
    const matchesSearch =
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.location.toLowerCase().includes(search.toLowerCase()) ||
      (b.subtitle && b.subtitle.toLowerCase().includes(search.toLowerCase()));
    const matchesLocation =
      locationFilter === "All Locations" || b.location === locationFilter;
    const matchesStatus =
      statusFilter === "All Status" || b.status === statusFilter;
    const matchesDevice =
      deviceFilter === "All Devices" ||
      (deviceFilter === "Desktop" && (b.device === "desktop" || b.device === "both")) ||
      (deviceFilter === "Mobile" && (b.device === "mobile" || b.device === "both"));
    return matchesSearch && matchesLocation && matchesStatus && matchesDevice;
  });

  return (
    <div className="space-y-6">
      
      {/* ─── HEADER BAR (Matches banners page design.jpg) ─────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1D1D] tracking-wide">
            Banners
          </h1>
          <p className="text-xs text-[#6E5D57] mt-1 font-sans">
            Manage website banners and their display locations.
          </p>
        </div>

        <button
          onClick={() => toast.success("Upload Banner Modal Opened")}
          className="px-4.5 py-2.5 bg-[#5C061D] hover:bg-[#7A0A28] text-white font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4 text-white" />
          <span>Add New Banner</span>
        </button>
      </div>

      {/* ─── TOP 5 STAT METRIC CARDS (Matches Image 2 Exactly) ──────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Total Banners</span>
            <div className="w-7 h-7 rounded-xl bg-[#F5F0FF] text-purple-600 flex items-center justify-center">
              <ImageIcon className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">24</div>
          <span className="text-[10px] text-[#6E5D57]">All Banners</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Active Banners</span>
            <div className="w-7 h-7 rounded-xl bg-[#F0FDF4] text-green-600 flex items-center justify-center">
              <CheckCircle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">18</div>
          <span className="text-[10px] text-green-600 font-semibold">75% of Total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Inactive Banners</span>
            <div className="w-7 h-7 rounded-xl bg-[#FFF7ED] text-orange-600 flex items-center justify-center">
              <EyeOff className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">6</div>
          <span className="text-[10px] text-[#6E5D57]">25% of Total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Desktop Banners</span>
            <div className="w-7 h-7 rounded-xl bg-[#EFF6FF] text-blue-600 flex items-center justify-center">
              <Monitor className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">14</div>
          <span className="text-[10px] text-[#6E5D57]">58% of Total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Mobile Banners</span>
            <div className="w-7 h-7 rounded-xl bg-[#FDF2F4] text-[#5C061D] flex items-center justify-center">
              <Smartphone className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">10</div>
          <span className="text-[10px] text-[#6E5D57]">42% of Total</span>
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
              placeholder="Search banner by title or location..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] placeholder:text-[#888888] focus:outline-none focus:border-[#5C061D]"
            />
          </div>

          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
          >
            <option>All Locations</option>
            <option>Home - Hero Slider</option>
            <option>Home - Slider 2</option>
            <option>Home - Category Banner</option>
            <option>Collection Page Banner</option>
            <option>Offer Banner</option>
            <option>Footer Banner</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
          >
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <select
            value={deviceFilter}
            onChange={(e) => setDeviceFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
          >
            <option>All Devices</option>
            <option>Desktop</option>
            <option>Mobile</option>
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
              setLocationFilter("All Locations");
              setStatusFilter("All Status");
              setDeviceFilter("All Devices");
            }}
            className="px-3 py-2 text-xs font-semibold text-[#6E5D57] hover:text-[#5C061D] flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* ─── DATA TABLE VIEW (Matches Image 2 banners page design.jpg) ────── */}
      <div className="bg-white border border-[#E8D8D3] rounded-2xl overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F6] text-[10px] uppercase font-bold text-[#6E5D57] border-b border-[#E8D8D3]">
              <tr>
                <th className="py-3 px-3 w-8">
                  <input type="checkbox" className="accent-[#5C061D] w-3.5 h-3.5 rounded" />
                </th>
                <th className="py-3 px-4">Banner</th>
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4 text-center">Device</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Priority</th>
                <th className="py-3 px-4">Date Added</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E2DE]">
              {filteredBanners.map((ban) => (
                <tr key={ban.id} className="hover:bg-[#FFF9F8] transition-colors group">
                  
                  {/* Checkbox */}
                  <td className="py-3.5 px-3">
                    <input type="checkbox" className="accent-[#5C061D] w-3.5 h-3.5 rounded cursor-pointer" />
                  </td>

                  {/* Banner Preview Thumbnail */}
                  <td className="py-3.5 px-4">
                    <div className="w-28 h-12 rounded-lg overflow-hidden border border-[#E8D8D3] bg-[#FFF9F8]">
                      <img
                        src={ban.image}
                        alt={ban.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </td>

                  {/* Title & Subtitle */}
                  <td className="py-3.5 px-4">
                    <div>
                      <h4 className="font-bold text-[#1D1D1D] text-xs sm:text-sm group-hover:text-[#5C061D] transition-colors">
                        {ban.title}
                      </h4>
                      {ban.subtitle && (
                        <p className="text-[11px] text-[#6E5D57] mt-0.5">{ban.subtitle}</p>
                      )}
                    </div>
                  </td>

                  {/* Location */}
                  <td className="py-3.5 px-4 text-[#6E5D57] font-medium text-xs">
                    {ban.location}
                  </td>

                  {/* Device Badges */}
                  <td className="py-3.5 px-4 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      {(ban.device === "desktop" || ban.device === "both") && (
                        <span className="p-1 rounded-md bg-[#FAF8F6] border border-[#E8D8D3] text-[#5C061D]" title="Desktop">
                          <Monitor className="w-3.5 h-3.5" />
                        </span>
                      )}
                      {(ban.device === "mobile" || ban.device === "both") && (
                        <span className="p-1 rounded-md bg-[#FAF8F6] border border-[#E8D8D3] text-[#5C061D]" title="Mobile">
                          <Smartphone className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Status Badge */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                        ban.status === "Active"
                          ? "bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]/40"
                          : "bg-[#FEE2E2] text-[#B91C1C] border border-[#FCA5A5]/40"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full fill-current" />
                      <span>{ban.status}</span>
                    </span>
                  </td>

                  {/* Priority Number */}
                  <td className="py-3.5 px-4 text-center font-bold text-[#1D1D1D]">
                    {ban.priority}
                  </td>

                  {/* Date Added */}
                  <td className="py-3.5 px-4 text-[#6E5D57] text-[11px]">
                    {ban.dateAdded}
                  </td>

                  {/* Action Buttons */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => toast.info(`Editing ${ban.title}`)}
                        className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                        title="Edit Banner"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => toast.info(`Previewing ${ban.title}`)}
                        className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                        title="Preview Banner"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => toast.error(`Deleted ${ban.title}`)}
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
          <span>Showing 1 to 6 of 24 banners</span>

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
            <button className="px-2.5 py-1 bg-white border border-[#E8D8D3] rounded-lg text-[#6E5D57] hover:text-[#1D1D1D] cursor-pointer">
              Next ›
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
