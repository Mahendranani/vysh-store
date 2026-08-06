"use client";

import React, { useState } from "react";
import { ADMIN_ORDERS, AdminOrder } from "@/data/adminMockData";
import {
  Search,
  Filter,
  RotateCcw,
  Eye,
  Copy,
  Printer,
  MoreVertical,
  ShoppingBag,
  Clock,
  Truck,
  CheckCircle,
  XCircle,
  Calendar,
} from "lucide-react";
import { toast } from "sonner";

export function OrdersClient() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [paymentFilter, setPaymentFilter] = useState("All Payment Status");

  const filteredOrders = ADMIN_ORDERS.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.phone.includes(search);
    const matchesStatus =
      statusFilter === "All Status" || o.status === statusFilter;
    const matchesPayment =
      paymentFilter === "All Payment Status" || o.paymentStatus === paymentFilter;
    return matchesSearch && matchesStatus && matchesPayment;
  });

  const handleCopyOrderId = (id: string) => {
    navigator.clipboard.writeText(id);
    toast.success(`Copied Order ID: ${id}`);
  };

  return (
    <div className="space-y-6">
      
      {/* ─── HEADER BAR (Matches order-management page design.jpg) ─────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1D1D] tracking-wide">
            Orders
          </h1>
          <p className="text-xs text-[#6E5D57] mt-1 font-sans">
            Manage and track all customer orders.
          </p>
        </div>
      </div>

      {/* ─── TOP 5 STAT METRIC CARDS (Matches Image 2 Exactly) ──────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Total Orders</span>
            <div className="w-7 h-7 rounded-xl bg-[#F5F0FF] text-purple-600 flex items-center justify-center">
              <ShoppingBag className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">1,258</div>
          <span className="text-[10px] text-[#6E5D57]">All Orders</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Pending Orders</span>
            <div className="w-7 h-7 rounded-xl bg-[#FFF7ED] text-amber-600 flex items-center justify-center">
              <Clock className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">86</div>
          <span className="text-[10px] text-amber-600 font-semibold">Awaiting Processing</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Processing Orders</span>
            <div className="w-7 h-7 rounded-xl bg-[#EFF6FF] text-blue-600 flex items-center justify-center">
              <Truck className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">320</div>
          <span className="text-[10px] text-blue-600 font-semibold">Being Processed</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Delivered Orders</span>
            <div className="w-7 h-7 rounded-xl bg-[#F0FDF4] text-green-600 flex items-center justify-center">
              <CheckCircle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">685</div>
          <span className="text-[10px] text-green-600 font-semibold">Successfully Delivered</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Cancelled Orders</span>
            <div className="w-7 h-7 rounded-xl bg-[#FEE2E2] text-red-600 flex items-center justify-center">
              <XCircle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">95</div>
          <span className="text-[10px] text-red-600 font-semibold">Cancelled Orders</span>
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
              placeholder="Search by Order ID, Customer..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] placeholder:text-[#888888] focus:outline-none focus:border-[#5C061D]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
          >
            <option>All Status</option>
            <option>Pending</option>
            <option>Processing</option>
            <option>Shipped</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>

          <select
            value={paymentFilter}
            onChange={(e) => setPaymentFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
          >
            <option>All Payment Status</option>
            <option>Paid</option>
            <option>Unpaid</option>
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
              setPaymentFilter("All Payment Status");
            }}
            className="px-3 py-2 text-xs font-semibold text-[#6E5D57] hover:text-[#5C061D] flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* ─── DATA TABLE VIEW (Matches Image 2 order-management page design.jpg) */}
      <div className="bg-white border border-[#E8D8D3] rounded-2xl overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F6] text-[10px] uppercase font-bold text-[#6E5D57] border-b border-[#E8D8D3]">
              <tr>
                <th className="py-3 px-3 w-8">
                  <input type="checkbox" className="accent-[#5C061D] w-3.5 h-3.5 rounded" />
                </th>
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Payment</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Items</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E2DE]">
              {filteredOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-[#FFF9F8] transition-colors group">
                  
                  {/* Checkbox */}
                  <td className="py-3.5 px-3">
                    <input type="checkbox" className="accent-[#5C061D] w-3.5 h-3.5 rounded cursor-pointer" />
                  </td>

                  {/* Order ID */}
                  <td className="py-3.5 px-4 font-mono font-bold text-[#1D1D1D] group-hover:text-[#5C061D] transition-colors">
                    {ord.id}
                  </td>

                  {/* Customer Avatar & Contact */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={ord.customerAvatar || "/category-cards/necklaces.png"}
                        alt={ord.customer}
                        className="w-8 h-8 rounded-full object-cover border border-[#E8D8D3] shrink-0"
                      />
                      <div>
                        <h4 className="font-bold text-[#1D1D1D] text-xs">{ord.customer}</h4>
                        <p className="text-[10px] text-[#6E5D57] font-mono">{ord.phone}</p>
                      </div>
                    </div>
                  </td>

                  {/* Date */}
                  <td className="py-3.5 px-4 text-[#6E5D57] text-[11px]">
                    {ord.date}
                  </td>

                  {/* Amount */}
                  <td className="py-3.5 px-4 font-bold text-[#1D1D1D] text-xs font-sans tabular-nums">
                    ₹{ord.amount.toLocaleString("en-IN")}
                  </td>

                  {/* Payment Gateway & Paid Status */}
                  <td className="py-3.5 px-4">
                    <div>
                      <span className="font-semibold text-[#1D1D1D] text-xs block">{ord.payment}</span>
                      <span
                        className={`text-[10px] font-bold block ${
                          ord.paymentStatus === "Paid" ? "text-green-600" : "text-purple-600"
                        }`}
                      >
                        {ord.paymentStatus || (ord.payment === "COD" ? "Unpaid" : "Paid")}
                      </span>
                    </div>
                  </td>

                  {/* Status Badge */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                        ord.status === "Delivered"
                          ? "bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]/40"
                          : ord.status === "Processing"
                          ? "bg-[#DBEAFE] text-[#1E40AF] border border-[#BFDBFE]/40"
                          : ord.status === "Shipped"
                          ? "bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD]/40"
                          : ord.status === "Pending"
                          ? "bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A]/40"
                          : "bg-[#FEE2E2] text-[#B91C1C] border border-[#FCA5A5]/40"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full fill-current" />
                      <span>{ord.status}</span>
                    </span>
                  </td>

                  {/* Product Thumbnails Stack */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1">
                      <div className="flex -space-x-2 overflow-hidden">
                        {ord.products.slice(0, 3).map((p, idx) => (
                          <div key={idx} className="inline-block h-8 w-8 rounded-lg bg-[#FAF8F6] p-0.5 ring-2 ring-white border border-[#E8D8D3] shrink-0">
                            <img
                              src={p.image}
                              alt={p.name}
                              className="w-full h-full object-contain"
                            />
                          </div>
                        ))}
                      </div>
                      <span className="text-[10px] text-[#6E5D57] font-semibold font-sans tabular-nums ml-1">
                        +{ord.totalItems || ord.products.length} items
                      </span>
                    </div>
                  </td>

                  {/* Action Buttons */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => toast.info(`Viewing ${ord.id}`)}
                        className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleCopyOrderId(ord.id)}
                        className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                        title="Copy ID"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => toast.info(`Printing invoice for ${ord.id}`)}
                        className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                        title="Print Invoice"
                      >
                        <Printer className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => toast.info(`More options for ${ord.id}`)}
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
          <span>Showing 1 to 8 of 1,258 orders</span>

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
              158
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
