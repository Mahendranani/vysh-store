"use client";

import React, { useState } from "react";
import { ADMIN_OFFERS, AdminOffer } from "@/data/adminMockData";
import {
  Search,
  Plus,
  Upload,
  Filter,
  RotateCcw,
  Eye,
  Edit,
  MoreVertical,
  Tag,
  CheckCircle,
  Clock,
  AlertCircle,
  IndianRupee,
  Copy,
  Calendar,
} from "lucide-react";
import { toast } from "sonner";

export function OffersClient() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [channelFilter, setChannelFilter] = useState("All Channels");

  const filteredOffers = ADMIN_OFFERS.filter((o) => {
    const matchesSearch =
      o.name.toLowerCase().includes(search.toLowerCase()) ||
      o.code.toLowerCase().includes(search.toLowerCase()) ||
      (o.subtitle && o.subtitle.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus =
      statusFilter === "All Status" || o.status === statusFilter;
    const matchesType =
      typeFilter === "All Types" || o.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success(`Copied code: ${code}`);
  };

  return (
    <div className="space-y-6">
      
      {/* ─── HEADER BAR (Matches offers page design.jpg) ─────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1D1D] tracking-wide">
            Offers
          </h1>
          <p className="text-xs text-[#6E5D57] mt-1 font-sans">
            Create, manage and track all offers and discounts.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => toast.success("Create Offer Modal Opened")}
            className="px-4.5 py-2.5 bg-[#5C061D] hover:bg-[#7A0A28] text-white font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4 text-white" />
            <span>Create Offer</span>
          </button>

          <button
            onClick={() => toast.info("Exporting offers CSV...")}
            className="px-4 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-semibold text-[#1D1D1D] hover:bg-[#FFF9F8] transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#5C061D]" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* ─── TOP 5 STAT METRIC CARDS (Matches Image 2 Exactly) ──────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Total Offers</span>
            <div className="w-7 h-7 rounded-xl bg-[#F5F0FF] text-purple-600 flex items-center justify-center">
              <Tag className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">56</div>
          <span className="text-[10px] text-[#6E5D57]">All Offers</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Active Offers</span>
            <div className="w-7 h-7 rounded-xl bg-[#F0FDF4] text-green-600 flex items-center justify-center">
              <CheckCircle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">18</div>
          <span className="text-[10px] text-green-600 font-semibold">32.1% of total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Scheduled Offers</span>
            <div className="w-7 h-7 rounded-xl bg-[#FFF7ED] text-orange-600 flex items-center justify-center">
              <Clock className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">7</div>
          <span className="text-[10px] text-orange-600 font-semibold">12.5% of total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Expired Offers</span>
            <div className="w-7 h-7 rounded-xl bg-[#FEE2E2] text-red-600 flex items-center justify-center">
              <AlertCircle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">31</div>
          <span className="text-[10px] text-red-600 font-semibold">55.4% of total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Total Discount Given</span>
            <div className="w-7 h-7 rounded-xl bg-[#EFF6FF] text-blue-600 flex items-center justify-center">
              <IndianRupee className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">₹18,75,320</div>
          <span className="text-[10px] text-[#6E5D57]">All time</span>
        </div>
      </div>

      {/* ─── SEARCH & FILTER TOOLBAR ────────────────────────────────────────── */}
      <div className="bg-white border border-[#E8D8D3] rounded-2xl p-3.5 sm:p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <div className="relative min-w-[200px] flex-1">
            <Search className="w-4 h-4 text-[#888888] absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by offer name or code..."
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
            <option>Scheduled</option>
            <option>Expired</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
          >
            <option>All Types</option>
            <option>Percentage</option>
            <option>Fixed</option>
            <option>Shipping</option>
          </select>

          <select
            value={channelFilter}
            onChange={(e) => setChannelFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
          >
            <option>All Channels</option>
            <option>Web Store</option>
            <option>Mobile App</option>
          </select>

          <div className="relative">
            <input
              type="text"
              defaultValue="Select Date Range"
              className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none pr-8 cursor-pointer"
            />
            <Calendar className="w-3.5 h-3.5 text-[#888888] absolute right-2.5 top-2.5 pointer-events-none" />
          </div>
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
              setTypeFilter("All Types");
              setChannelFilter("All Channels");
            }}
            className="px-3 py-2 text-xs font-semibold text-[#6E5D57] hover:text-[#5C061D] flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* ─── DATA TABLE VIEW (Matches Image 2 offers page design.jpg) ─────── */}
      <div className="bg-white border border-[#E8D8D3] rounded-2xl overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F6] text-[10px] uppercase font-bold text-[#6E5D57] border-b border-[#E8D8D3]">
              <tr>
                <th className="py-3 px-3 w-8">
                  <input type="checkbox" className="accent-[#5C061D] w-3.5 h-3.5 rounded" />
                </th>
                <th className="py-3 px-4">Offer Name</th>
                <th className="py-3 px-4">Offer Code</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Discount</th>
                <th className="py-3 px-4">Valid Period</th>
                <th className="py-3 px-4">Usage</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E2DE]">
              {filteredOffers.map((off) => {
                const maxVal = typeof off.maxUsage === "number" ? off.maxUsage : 1000;
                const pct = Math.min(100, Math.round((off.usageCount / maxVal) * 100));

                return (
                  <tr key={off.id} className="hover:bg-[#FFF9F8] transition-colors group">
                    
                    {/* Checkbox */}
                    <td className="py-3.5 px-3">
                      <input type="checkbox" className="accent-[#5C061D] w-3.5 h-3.5 rounded cursor-pointer" />
                    </td>

                    {/* Offer Badge Icon & Name */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-14 h-12 rounded-xl flex items-center justify-center text-[9px] font-bold text-center px-1 leading-tight shrink-0 shadow-2xs ${
                            off.badgeBg || "bg-[#24040E] text-amber-300"
                          }`}
                        >
                          {off.badgeText || off.discount}
                        </div>
                        <div>
                          <h4 className="font-bold text-[#1D1D1D] text-xs sm:text-sm group-hover:text-[#5C061D] transition-colors">
                            {off.name}
                          </h4>
                          {off.subtitle && (
                            <p className="text-[11px] text-[#6E5D57] mt-0.5">{off.subtitle}</p>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Offer Code & Copy Icon */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono font-bold text-[#1D1D1D] text-xs">
                          {off.code}
                        </span>
                        <button
                          onClick={() => handleCopyCode(off.code)}
                          className="p-1 text-[#888888] hover:text-[#5C061D] cursor-pointer"
                          title="Copy Code"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>

                    {/* Type Badge */}
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                          off.type === "Percentage"
                            ? "bg-purple-100 text-purple-700 border border-purple-200"
                            : off.type === "Fixed"
                            ? "bg-blue-100 text-blue-700 border border-blue-200"
                            : "bg-orange-100 text-orange-700 border border-orange-200"
                        }`}
                      >
                        {off.type}
                      </span>
                    </td>

                    {/* Discount */}
                    <td className="py-3.5 px-4">
                      <div>
                        <span className="font-bold text-[#1D1D1D] text-xs block">{off.discount}</span>
                        {off.discountSubtext && (
                          <span className="text-[10px] text-[#6E5D57] block">{off.discountSubtext}</span>
                        )}
                      </div>
                    </td>

                    {/* Valid Period */}
                    <td className="py-3.5 px-4 text-[#6E5D57] text-[11px]">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-[#888888]" />
                          <span>{off.startDate}</span>
                        </div>
                        <div className="text-[10px] text-[#888888] pl-4">to {off.endDate}</div>
                      </div>
                    </td>

                    {/* Usage Bar */}
                    <td className="py-3.5 px-4">
                      <div className="space-y-1 max-w-[120px]">
                        <span className="text-[11px] font-bold text-[#1D1D1D]">
                          {off.usageCount} / {off.maxUsage}
                        </span>
                        <div className="w-full bg-[#FAF8F6] h-1.5 rounded-full overflow-hidden border border-[#E8D8D3]">
                          <div
                            className="bg-[#5C061D] h-full rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                          off.status === "Active"
                            ? "bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]/40"
                            : off.status === "Scheduled"
                            ? "bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A]/40"
                            : "bg-[#FEE2E2] text-[#B91C1C] border border-[#FCA5A5]/40"
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full fill-current" />
                        <span>{off.status}</span>
                      </span>
                    </td>

                    {/* Action Buttons */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => toast.info(`Viewing ${off.code}`)}
                          className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                          title="View Offer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => toast.info(`Editing ${off.code}`)}
                          className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                          title="Edit Offer"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => toast.info(`More options for ${off.code}`)}
                          className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                          title="More"
                        >
                          <MoreVertical className="w-3.5 h-3.5" />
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
          <span>Showing 1 to 6 of 56 offers</span>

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
              10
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
