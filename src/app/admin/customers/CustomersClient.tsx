"use client";

import React, { useState } from "react";
import { ADMIN_CUSTOMERS, AdminCustomer } from "@/data/adminMockData";
import {
  Search,
  Plus,
  Upload,
  Filter,
  RotateCcw,
  Eye,
  Copy,
  Edit,
  MoreVertical,
  Users,
  UserPlus,
  ShoppingBag,
  IndianRupee,
  BarChart3,
  Phone,
  MessageCircle,
  Calendar,
} from "lucide-react";
import { toast } from "sonner";

export function CustomersClient() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [groupFilter, setGroupFilter] = useState("All Groups");

  const filteredCustomers = ADMIN_CUSTOMERS.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search);
    const matchesStatus =
      statusFilter === "All Status" || c.status === statusFilter;
    const matchesGroup =
      groupFilter === "All Groups" || c.group === groupFilter;
    return matchesSearch && matchesStatus && matchesGroup;
  });

  const handleCopyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    toast.success(`Copied email: ${email}`);
  };

  return (
    <div className="space-y-6">
      
      {/* ─── HEADER BAR (Matches customers page design.jpg) ────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1D1D] tracking-wide">
            Customers
          </h1>
          <p className="text-xs text-[#6E5D57] mt-1 font-sans">
            Manage your customers and track their order history.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => toast.success("Add Customer Modal Opened")}
            className="px-4.5 py-2.5 bg-[#5C061D] hover:bg-[#7A0A28] text-white font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4 text-white" />
            <span>Add Customer</span>
          </button>

          <button
            onClick={() => toast.info("Exporting customers CSV...")}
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
            <span className="text-[11px] font-semibold text-[#6E5D57]">Total Customers</span>
            <div className="w-7 h-7 rounded-xl bg-[#F5F0FF] text-purple-600 flex items-center justify-center">
              <Users className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">2,386</div>
          <span className="text-[10px] text-[#6E5D57]">All Customers</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">New Customers (This Month)</span>
            <div className="w-7 h-7 rounded-xl bg-[#F0FDF4] text-green-600 flex items-center justify-center">
              <UserPlus className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">356</div>
          <span className="text-[10px] text-green-600 font-semibold">+18.6% from last month</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Repeat Customers</span>
            <div className="w-7 h-7 rounded-xl bg-[#FFF7ED] text-orange-600 flex items-center justify-center">
              <ShoppingBag className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">1,248</div>
          <span className="text-[10px] text-[#6E5D57]">52.3% of total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Total Sales</span>
            <div className="w-7 h-7 rounded-xl bg-[#EFF6FF] text-blue-600 flex items-center justify-center">
              <IndianRupee className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">₹2,48,75,600</div>
          <span className="text-[10px] text-[#6E5D57]">From all customers</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Avg. Order Value</span>
            <div className="w-7 h-7 rounded-xl bg-[#FDF2F4] text-[#5C061D] flex items-center justify-center">
              <BarChart3 className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">₹8,750</div>
          <span className="text-[10px] text-[#6E5D57]">Per Order</span>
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
              placeholder="Search by name, phone or email..."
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

          <select
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
          >
            <option>All Groups</option>
            <option>VIP</option>
            <option>Regular</option>
            <option>New</option>
          </select>

          <div className="relative">
            <input
              type="text"
              defaultValue="Select Signup Date"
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
              setGroupFilter("All Groups");
            }}
            className="px-3 py-2 text-xs font-semibold text-[#6E5D57] hover:text-[#5C061D] flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* ─── DATA TABLE VIEW (Matches Image 2 customers page design.jpg) ───── */}
      <div className="bg-white border border-[#E8D8D3] rounded-2xl overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F6] text-[10px] uppercase font-bold text-[#6E5D57] border-b border-[#E8D8D3]">
              <tr>
                <th className="py-3 px-3 w-8">
                  <input type="checkbox" className="accent-[#5C061D] w-3.5 h-3.5 rounded" />
                </th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4 text-center">Total Orders</th>
                <th className="py-3 px-4">Total Spent</th>
                <th className="py-3 px-4">Last Order</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Group</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E2DE]">
              {filteredCustomers.map((cust) => (
                <tr key={cust.id} className="hover:bg-[#FFF9F8] transition-colors group">
                  
                  {/* Checkbox */}
                  <td className="py-3.5 px-3">
                    <input type="checkbox" className="accent-[#5C061D] w-3.5 h-3.5 rounded cursor-pointer" />
                  </td>

                  {/* Customer Profile Avatar & Name */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={cust.avatar || "/category-cards/necklaces.png"}
                        alt={cust.name}
                        className="w-8 h-8 rounded-full object-cover border border-[#E8D8D3] shrink-0"
                      />
                      <div>
                        <h4 className="font-bold text-[#1D1D1D] text-xs group-hover:text-[#5C061D] transition-colors">
                          {cust.name}
                        </h4>
                        <p className="text-[11px] text-[#6E5D57]">{cust.email}</p>
                      </div>
                    </div>
                  </td>

                  {/* Contact Number & WhatsApp Icon */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1.5 text-[#1D1D1D] font-mono text-xs">
                      <Phone className="w-3.5 h-3.5 text-[#6E5D57]" />
                      <span>{cust.phone}</span>
                      <a
                        href={`https://wa.me/91${cust.phone}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-green-600 hover:text-green-700 ml-1 cursor-pointer"
                        title="WhatsApp Chat"
                      >
                        <MessageCircle className="w-3.5 h-3.5 fill-green-600 text-white" />
                      </a>
                    </div>
                  </td>

                  {/* Total Orders */}
                  <td className="py-3.5 px-4 text-center">
                    <div>
                      <span className="font-bold text-[#1D1D1D] text-xs block">{cust.totalOrders}</span>
                      <span className="text-[10px] text-[#6E5D57] block">
                        {cust.totalOrders === 1 ? "Order" : "Orders"}
                      </span>
                    </div>
                  </td>

                  {/* Total Spent */}
                  <td className="py-3.5 px-4">
                    <div>
                      <span className="font-bold text-[#1D1D1D] text-xs block">
                        ₹{cust.totalSpent.toLocaleString("en-IN")}
                      </span>
                      <span
                        className={`text-[10px] font-bold block ${
                          cust.valueTier === "High Value"
                            ? "text-green-600"
                            : cust.valueTier === "Medium Value"
                            ? "text-amber-700"
                            : "text-red-600"
                        }`}
                      >
                        {cust.valueTier}
                      </span>
                    </div>
                  </td>

                  {/* Last Order Date */}
                  <td className="py-3.5 px-4 text-[#6E5D57] text-[11px]">
                    {cust.lastOrderDate}
                  </td>

                  {/* Status Badge */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                        cust.status === "Active"
                          ? "bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]/40"
                          : "bg-[#FEE2E2] text-[#B91C1C] border border-[#FCA5A5]/40"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full fill-current" />
                      <span>{cust.status}</span>
                    </span>
                  </td>

                  {/* Group Badge */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold ${
                        cust.group === "VIP"
                          ? "bg-[#F5F0FF] text-[#7E22CE] border border-[#E9D5FF]"
                          : cust.group === "Regular"
                          ? "bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]"
                          : "bg-[#FFF7ED] text-[#C2410C] border border-[#FFEDD5]"
                      }`}
                    >
                      {cust.group}
                    </span>
                  </td>

                  {/* Action Buttons */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => toast.info(`Viewing ${cust.name}`)}
                        className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleCopyEmail(cust.email)}
                        className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                        title="Copy Email"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => toast.info(`Editing ${cust.name}`)}
                        className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                        title="Edit Customer"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => toast.info(`More options for ${cust.name}`)}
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
          <span>Showing 1 to 8 of 2,386 customers</span>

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
              239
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
