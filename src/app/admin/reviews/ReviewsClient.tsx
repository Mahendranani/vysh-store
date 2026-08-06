"use client";

import React, { useState } from "react";
import { ADMIN_REVIEWS, AdminReview } from "@/data/adminMockData";
import {
  Search,
  Filter,
  RotateCcw,
  Eye,
  Check,
  X,
  MoreVertical,
  Star,
  CheckCircle,
  Clock,
  XCircle,
  Calendar,
} from "lucide-react";
import { toast } from "sonner";

export function ReviewsClient() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"All" | "Pending" | "Published" | "Rejected">("All");
  const [ratingFilter, setRatingFilter] = useState("All Ratings");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const filteredReviews = ADMIN_REVIEWS.filter((r) => {
    const matchesSearch =
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.comment.toLowerCase().includes(search.toLowerCase()) ||
      r.productName.toLowerCase().includes(search.toLowerCase()) ||
      r.customerName.toLowerCase().includes(search.toLowerCase());

    const matchesTab =
      activeTab === "All" || r.status === activeTab;

    const matchesStatus =
      statusFilter === "All Status" || r.status === statusFilter;

    const matchesRating =
      ratingFilter === "All Ratings" || r.rating === parseInt(ratingFilter);

    return matchesSearch && matchesTab && matchesStatus && matchesRating;
  });

  const handleApprove = (id: string, title: string) => {
    toast.success(`Published review: "${title}"`);
  };

  const handleReject = (id: string, title: string) => {
    toast.error(`Rejected review: "${title}"`);
  };

  return (
    <div className="space-y-6">
      
      {/* ─── HEADER BAR (Matches reviews page design.jpg) ────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1D1D] tracking-wide">
            Reviews
          </h1>
          <p className="text-xs text-[#6E5D57] mt-1 font-sans">
            Manage and moderate customer reviews.
          </p>
        </div>
      </div>

      {/* ─── TOP 5 STAT METRIC CARDS (Matches Image 2 Exactly) ──────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Total Reviews</span>
            <div className="w-7 h-7 rounded-xl bg-[#F5F0FF] text-purple-600 flex items-center justify-center">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">1,248</div>
          <span className="text-[10px] text-[#6E5D57]">All Time</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Published Reviews</span>
            <div className="w-7 h-7 rounded-xl bg-[#F0FDF4] text-green-600 flex items-center justify-center">
              <CheckCircle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">1,098</div>
          <span className="text-[10px] text-green-600 font-semibold">88.0% of Total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Pending Reviews</span>
            <div className="w-7 h-7 rounded-xl bg-[#FFF7ED] text-orange-600 flex items-center justify-center">
              <Clock className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">124</div>
          <span className="text-[10px] text-orange-600 font-semibold">9.9% of Total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Rejected Reviews</span>
            <div className="w-7 h-7 rounded-xl bg-[#FEE2E2] text-red-600 flex items-center justify-center">
              <XCircle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">26</div>
          <span className="text-[10px] text-red-600 font-semibold">2.1% of Total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Average Rating</span>
            <div className="w-7 h-7 rounded-xl bg-[#FEF9C3] text-amber-600 flex items-center justify-center">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">4.7</div>
          <div className="flex items-center gap-0.5 text-amber-500 text-[10px]">
            {"★".repeat(5)}
          </div>
        </div>
      </div>

      {/* ─── SEARCH & FILTER TOOLBAR ────────────────────────────────────────── */}
      <div className="bg-white border border-[#E8D8D3] rounded-2xl p-3.5 sm:p-4 shadow-2xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 flex-1">
            <div className="relative min-w-[220px] flex-1">
              <Search className="w-4 h-4 text-[#888888] absolute left-3 top-2.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search review, customer or product..."
                className="w-full pl-9 pr-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] placeholder:text-[#888888] focus:outline-none focus:border-[#5C061D]"
              />
            </div>

            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
              className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
            >
              <option>All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
            >
              <option>All Status</option>
              <option>Published</option>
              <option>Pending</option>
              <option>Rejected</option>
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
                setRatingFilter("All Ratings");
                setStatusFilter("All Status");
                setActiveTab("All");
              }}
              className="px-3 py-2 text-xs font-semibold text-[#6E5D57] hover:text-[#5C061D] flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* ─── TABS ROW (Matches Image 2 Exactly) ─────────────────────────── */}
        <div className="flex items-center gap-6 border-b border-[#E8D8D3] pt-2 text-xs font-semibold">
          <button
            onClick={() => setActiveTab("All")}
            className={`pb-2 border-b-2 transition-colors cursor-pointer ${
              activeTab === "All"
                ? "border-[#5C061D] text-[#5C061D]"
                : "border-transparent text-[#6E5D57] hover:text-[#1D1D1D]"
            }`}
          >
            All Reviews (1,248)
          </button>
          <button
            onClick={() => setActiveTab("Pending")}
            className={`pb-2 border-b-2 transition-colors cursor-pointer ${
              activeTab === "Pending"
                ? "border-[#5C061D] text-[#5C061D]"
                : "border-transparent text-[#6E5D57] hover:text-[#1D1D1D]"
            }`}
          >
            Pending (124)
          </button>
          <button
            onClick={() => setActiveTab("Published")}
            className={`pb-2 border-b-2 transition-colors cursor-pointer ${
              activeTab === "Published"
                ? "border-[#5C061D] text-[#5C061D]"
                : "border-transparent text-[#6E5D57] hover:text-[#1D1D1D]"
            }`}
          >
            Published (1,098)
          </button>
          <button
            onClick={() => setActiveTab("Rejected")}
            className={`pb-2 border-b-2 transition-colors cursor-pointer ${
              activeTab === "Rejected"
                ? "border-[#5C061D] text-[#5C061D]"
                : "border-transparent text-[#6E5D57] hover:text-[#1D1D1D]"
            }`}
          >
            Rejected (26)
          </button>
        </div>
      </div>

      {/* ─── DATA TABLE VIEW (Matches Image 2 reviews page design.jpg) ─────── */}
      <div className="bg-white border border-[#E8D8D3] rounded-2xl overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F6] text-[10px] uppercase font-bold text-[#6E5D57] border-b border-[#E8D8D3]">
              <tr>
                <th className="py-3 px-3 w-8">
                  <input type="checkbox" className="accent-[#5C061D] w-3.5 h-3.5 rounded" />
                </th>
                <th className="py-3 px-4 max-w-[280px]">Review</th>
                <th className="py-3 px-4">Product</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Rating</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E2DE]">
              {filteredReviews.map((rev) => (
                <tr key={rev.id} className="hover:bg-[#FFF9F8] transition-colors group">
                  
                  {/* Checkbox */}
                  <td className="py-3.5 px-3">
                    <input type="checkbox" className="accent-[#5C061D] w-3.5 h-3.5 rounded cursor-pointer" />
                  </td>

                  {/* Review Content & Thumbnail */}
                  <td className="py-3.5 px-4 max-w-[280px]">
                    <div className="flex gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#FAF8F6] p-1 flex items-center justify-center border border-[#E8D8D3] shrink-0 mt-0.5 shadow-2xs">
                        <img
                          src={rev.productImage}
                          alt={rev.productName}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#1D1D1D] text-xs leading-snug">
                          {rev.title}
                        </h4>
                        <p className="text-[11px] text-[#6E5D57] line-clamp-2 mt-0.5 leading-relaxed">
                          {rev.comment}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Product Details */}
                  <td className="py-3.5 px-4">
                    <div>
                      <span className="font-bold text-[#1D1D1D] text-xs block">{rev.productName}</span>
                      <span className="text-[11px] text-[#6E5D57] block">
                        ₹{rev.productPrice.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </td>

                  {/* Customer Info */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#F5F0FF] text-[#7E22CE] font-bold text-[10px] flex items-center justify-center shrink-0 border border-[#E9D5FF]">
                        {rev.customerInitials}
                      </div>
                      <div>
                        <h4 className="font-bold text-[#1D1D1D] text-xs">{rev.customerName}</h4>
                        <p className="text-[10px] text-[#6E5D57] font-mono">{rev.customerPhone}</p>
                        {rev.verifiedPurchase && (
                          <span className="text-[9px] text-green-600 font-bold block mt-0.5">
                            Verified Purchase
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Rating Stars */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-0.5 text-amber-500 text-xs">
                      {"★".repeat(rev.rating)}
                      <span className="text-gray-300">
                        {"★".repeat(5 - rev.rating)}
                      </span>
                    </div>
                  </td>

                  {/* Status Badge */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                        rev.status === "Published"
                          ? "bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]/40"
                          : rev.status === "Pending"
                          ? "bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A]/40"
                          : "bg-[#FEE2E2] text-[#B91C1C] border border-[#FCA5A5]/40"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full fill-current" />
                      <span>{rev.status}</span>
                    </span>
                  </td>

                  {/* Date */}
                  <td className="py-3.5 px-4 text-[#6E5D57] text-[11px]">
                    {rev.date}
                  </td>

                  {/* Action Buttons */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {rev.status === "Pending" ? (
                        <>
                          <button
                            onClick={() => handleApprove(rev.id, rev.title)}
                            className="p-1 rounded-lg text-green-600 hover:bg-green-50 border border-green-200 transition-colors"
                            title="Approve Review"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleReject(rev.id, rev.title)}
                            className="p-1 rounded-lg text-red-600 hover:bg-red-50 border border-red-200 transition-colors"
                            title="Reject Review"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => toast.info(`Viewing review ${rev.id}`)}
                          className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                          title="View Review"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        onClick={() => toast.info(`More options for review ${rev.id}`)}
                        className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                        title="More"
                      >
                        <MoreVertical className="w-3.5 h-3.5" />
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
          <span>Showing 1 to 7 of 1,248 reviews</span>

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
              125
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
