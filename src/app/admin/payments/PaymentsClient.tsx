"use client";

import React, { useState } from "react";
import {
  Search,
  Download,
  Filter,
  RotateCcw,
  Eye,
  MoreVertical,
  IndianRupee,
  CheckCircle,
  Clock,
  XCircle,
  RotateCcw as RefundIcon,
  Calendar,
  CreditCard,
  Building2,
  Wallet,
  Smartphone,
} from "lucide-react";
import { toast } from "sonner";

interface PaymentTransaction {
  id: string;
  gateway: string;
  orderId: string;
  orderDate: string;
  customerName: string;
  customerAvatar: string;
  customerPhone: string;
  amount: number;
  paymentMethod: "UPI" | "Credit Card" | "Net Banking" | "Wallet";
  methodDetail: string;
  status: "Success" | "Pending" | "Failed" | "Refunded";
  dateTime: string;
}

const MOCK_PAYMENTS_DATA: PaymentTransaction[] = [
  {
    id: "pay_Nf8xZ23a1b6",
    gateway: "Razorpay",
    orderId: "VYSH10025",
    orderDate: "06 Aug, 2026",
    customerName: "Neha Sharma",
    customerAvatar: "/category-cards/necklaces.png",
    customerPhone: "9876543210",
    amount: 45500,
    paymentMethod: "UPI",
    methodDetail: "neha@upi",
    status: "Success",
    dateTime: "06 Aug, 2026 10:30 AM",
  },
  {
    id: "pay_Nf8xY7hB2c1",
    gateway: "Razorpay",
    orderId: "VYSH10024",
    orderDate: "06 Aug, 2026",
    customerName: "Rahul Verma",
    customerAvatar: "/category-cards/earrings.png",
    customerPhone: "9123456780",
    amount: 28900,
    paymentMethod: "Credit Card",
    methodDetail: "**** **** 4242",
    status: "Success",
    dateTime: "06 Aug, 2026 09:15 AM",
  },
  {
    id: "pay_Nf8xX9kD3e2",
    gateway: "Razorpay",
    orderId: "VYSH10023",
    orderDate: "05 Aug, 2026",
    customerName: "Priya Patel",
    customerAvatar: "/category-cards/rings.png",
    customerPhone: "9988776655",
    amount: 62000,
    paymentMethod: "UPI",
    methodDetail: "priya@upi",
    status: "Success",
    dateTime: "05 Aug, 2026 06:20 PM",
  },
  {
    id: "pay_Nf8xW1pF4g3",
    gateway: "Razorpay",
    orderId: "VYSH10022",
    orderDate: "05 Aug, 2026",
    customerName: "Ankit Singh",
    customerAvatar: "/category-cards/pendent.png",
    customerPhone: "8877665544",
    amount: 38500,
    paymentMethod: "Net Banking",
    methodDetail: "HDFC Bank",
    status: "Pending",
    dateTime: "05 Aug, 2026 04:30 PM",
  },
  {
    id: "pay_Nf8xV5qG5h4",
    gateway: "Razorpay",
    orderId: "VYSH10021",
    orderDate: "05 Aug, 2026",
    customerName: "Sneha Iyer",
    customerAvatar: "/category-cards/bangles.png",
    customerPhone: "7766554433",
    amount: 24500,
    paymentMethod: "Wallet",
    methodDetail: "PhonePe Wallet",
    status: "Success",
    dateTime: "05 Aug, 2026 02:10 PM",
  },
  {
    id: "pay_Nf8xU7rH6i5",
    gateway: "Razorpay",
    orderId: "VYSH10020",
    orderDate: "04 Aug, 2026",
    customerName: "Vikram Mehta",
    customerAvatar: "/category-cards/mangalsutra.png",
    customerPhone: "9001122334",
    amount: 65900,
    paymentMethod: "Credit Card",
    methodDetail: "**** **** 1111",
    status: "Failed",
    dateTime: "04 Aug, 2026 11:50 AM",
  },
  {
    id: "pay_Nf8xT9sI7j6",
    gateway: "Razorpay",
    orderId: "VYSH10019",
    orderDate: "04 Aug, 2026",
    customerName: "Kavya Reddy",
    customerAvatar: "/category-cards/bracelets.png",
    customerPhone: "9556677889",
    amount: 32800,
    paymentMethod: "UPI",
    methodDetail: "kavya@upi",
    status: "Refunded",
    dateTime: "04 Aug, 2026 10:05 AM",
  },
  {
    id: "pay_Nf8xS0tJ8k7",
    gateway: "Razorpay",
    orderId: "VYSH10018",
    orderDate: "03 Aug, 2026",
    customerName: "Arjun Nair",
    customerAvatar: "/category-cards/anklets.png",
    customerPhone: "9344556677",
    amount: 15200,
    paymentMethod: "UPI",
    methodDetail: "arjun@upi",
    status: "Pending",
    dateTime: "03 Aug, 2026 05:40 PM",
  },
];

export function PaymentsClient() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"All" | "Success" | "Pending" | "Failed" | "Refunded">("All");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [methodFilter, setMethodFilter] = useState("All Payment Methods");

  const filteredPayments = MOCK_PAYMENTS_DATA.filter((p) => {
    const matchesSearch =
      p.id.toLowerCase().includes(search.toLowerCase()) ||
      p.orderId.toLowerCase().includes(search.toLowerCase()) ||
      p.customerName.toLowerCase().includes(search.toLowerCase()) ||
      p.methodDetail.toLowerCase().includes(search.toLowerCase());

    const matchesTab =
      activeTab === "All" || p.status === activeTab;

    const matchesStatus =
      statusFilter === "All Status" || p.status === statusFilter;

    const matchesMethod =
      methodFilter === "All Payment Methods" || p.paymentMethod === methodFilter;

    return matchesSearch && matchesTab && matchesStatus && matchesMethod;
  });

  return (
    <div className="space-y-6">
      
      {/* ─── HEADER BAR (Matches payment page design.jpg) ─────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1D1D] tracking-wide">
            Payments
          </h1>
          <p className="text-xs text-[#6E5D57] mt-1 font-sans">
            View and manage all payment transactions and refunds.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => toast.info("Exporting payments CSV...")}
            className="px-4.5 py-2.5 bg-[#5C061D] hover:bg-[#7A0A28] text-white font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Download className="w-4 h-4 text-white" />
            <span>Export</span>
          </button>

          <button
            onClick={() => toast.info("Payouts Overview")}
            className="px-4 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-semibold text-[#1D1D1D] hover:bg-[#FFF9F8] transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
          >
            <span>Payouts</span>
          </button>
        </div>
      </div>

      {/* ─── TOP 5 STAT METRIC CARDS (Matches Image 2 Exactly) ──────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Total Payments</span>
            <div className="w-7 h-7 rounded-xl bg-[#F5F0FF] text-purple-600 flex items-center justify-center">
              <IndianRupee className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">₹2,48,75,600</div>
          <span className="text-[10px] text-[#6E5D57]">All Time</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Successful Payments</span>
            <div className="w-7 h-7 rounded-xl bg-[#F0FDF4] text-green-600 flex items-center justify-center">
              <CheckCircle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">₹2,41,85,200</div>
          <span className="text-[10px] text-green-600 font-semibold">97.2% of total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Pending Payments</span>
            <div className="w-7 h-7 rounded-xl bg-[#FFF7ED] text-orange-600 flex items-center justify-center">
              <Clock className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">₹2,85,400</div>
          <span className="text-[10px] text-[#6E5D57]">1.1% of total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Failed Payments</span>
            <div className="w-7 h-7 rounded-xl bg-[#FEE2E2] text-red-600 flex items-center justify-center">
              <XCircle className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">₹3,05,000</div>
          <span className="text-[10px] text-red-600 font-semibold">1.2% of total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Total Refunds</span>
            <div className="w-7 h-7 rounded-xl bg-[#EFF6FF] text-blue-600 flex items-center justify-center">
              <RefundIcon className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">₹1,45,600</div>
          <span className="text-[10px] text-blue-600 font-semibold">36 Refunds</span>
        </div>
      </div>

      {/* ─── TABS & SEARCH/FILTER TOOLBAR (Matches Image 2 Exactly) ───────── */}
      <div className="bg-white border border-[#E8D8D3] rounded-2xl p-3.5 sm:p-4 shadow-2xs space-y-3">
        {/* Tabs */}
        <div className="flex items-center gap-6 border-b border-[#E8D8D3] pb-2 text-xs font-semibold">
          <button
            onClick={() => setActiveTab("All")}
            className={`pb-1 border-b-2 transition-colors cursor-pointer ${
              activeTab === "All"
                ? "border-[#5C061D] text-[#5C061D]"
                : "border-transparent text-[#6E5D57] hover:text-[#1D1D1D]"
            }`}
          >
            All Payments
          </button>
          <button
            onClick={() => setActiveTab("Success")}
            className={`pb-1 border-b-2 transition-colors cursor-pointer ${
              activeTab === "Success"
                ? "border-[#5C061D] text-[#5C061D]"
                : "border-transparent text-[#6E5D57] hover:text-[#1D1D1D]"
            }`}
          >
            Successful
          </button>
          <button
            onClick={() => setActiveTab("Pending")}
            className={`pb-1 border-b-2 transition-colors cursor-pointer ${
              activeTab === "Pending"
                ? "border-[#5C061D] text-[#5C061D]"
                : "border-transparent text-[#6E5D57] hover:text-[#1D1D1D]"
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => setActiveTab("Failed")}
            className={`pb-1 border-b-2 transition-colors cursor-pointer ${
              activeTab === "Failed"
                ? "border-[#5C061D] text-[#5C061D]"
                : "border-transparent text-[#6E5D57] hover:text-[#1D1D1D]"
            }`}
          >
            Failed
          </button>
          <button
            onClick={() => setActiveTab("Refunded")}
            className={`pb-1 border-b-2 transition-colors cursor-pointer ${
              activeTab === "Refunded"
                ? "border-[#5C061D] text-[#5C061D]"
                : "border-transparent text-[#6E5D57] hover:text-[#1D1D1D]"
            }`}
          >
            Refunded
          </button>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 flex-1">
            <div className="relative min-w-[220px] flex-1">
              <Search className="w-4 h-4 text-[#888888] absolute left-3 top-2.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search payment ID, order ID, customer..."
                className="w-full pl-9 pr-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] placeholder:text-[#888888] focus:outline-none focus:border-[#5C061D]"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
            >
              <option>All Status</option>
              <option value="Success">Success</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
              <option value="Refunded">Refunded</option>
            </select>

            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
            >
              <option>All Payment Methods</option>
              <option value="UPI">UPI</option>
              <option value="Credit Card">Credit Card</option>
              <option value="Net Banking">Net Banking</option>
              <option value="Wallet">Wallet</option>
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
                setMethodFilter("All Payment Methods");
                setActiveTab("All");
              }}
              className="px-3 py-2 text-xs font-semibold text-[#6E5D57] hover:text-[#5C061D] flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* ─── DATA TABLE VIEW (Matches Image 2 payment page design.jpg) ─────── */}
      <div className="bg-white border border-[#E8D8D3] rounded-2xl overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F6] text-[10px] uppercase font-bold text-[#6E5D57] border-b border-[#E8D8D3]">
              <tr>
                <th className="py-3 px-3 w-8">
                  <input type="checkbox" className="accent-[#5C061D] w-3.5 h-3.5 rounded" />
                </th>
                <th className="py-3 px-4">Payment ID</th>
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Payment Method</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Date & Time</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E2DE]">
              {filteredPayments.map((pay) => (
                <tr key={pay.id} className="hover:bg-[#FFF9F8] transition-colors group">
                  
                  {/* Checkbox */}
                  <td className="py-3.5 px-3">
                    <input type="checkbox" className="accent-[#5C061D] w-3.5 h-3.5 rounded cursor-pointer" />
                  </td>

                  {/* Payment ID & Gateway */}
                  <td className="py-3.5 px-4">
                    <div>
                      <span className="font-mono font-bold text-[#1D1D1D] group-hover:text-[#5C061D] transition-colors block">
                        {pay.id}
                      </span>
                      <span className="text-[10px] text-[#6E5D57] block">{pay.gateway}</span>
                    </div>
                  </td>

                  {/* Order ID & Date */}
                  <td className="py-3.5 px-4">
                    <div>
                      <span className="font-mono font-bold text-[#1D1D1D] text-xs block">
                        {pay.orderId}
                      </span>
                      <span className="text-[10px] text-[#6E5D57] block">{pay.orderDate}</span>
                    </div>
                  </td>

                  {/* Customer Avatar & Phone */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={pay.customerAvatar}
                        alt={pay.customerName}
                        className="w-8 h-8 rounded-full object-cover border border-[#E8D8D3] shrink-0"
                      />
                      <div>
                        <h4 className="font-bold text-[#1D1D1D] text-xs">{pay.customerName}</h4>
                        <p className="text-[10px] text-[#6E5D57] font-mono">{pay.customerPhone}</p>
                      </div>
                    </div>
                  </td>

                  {/* Amount */}
                  <td className="py-3.5 px-4 font-bold text-[#1D1D1D] text-xs">
                    ₹{pay.amount.toLocaleString("en-IN")}
                  </td>

                  {/* Payment Method Icon & Subtext */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      {pay.paymentMethod === "UPI" && <Smartphone className="w-4 h-4 text-[#6E5D57]" />}
                      {pay.paymentMethod === "Credit Card" && <CreditCard className="w-4 h-4 text-[#6E5D57]" />}
                      {pay.paymentMethod === "Net Banking" && <Building2 className="w-4 h-4 text-[#6E5D57]" />}
                      {pay.paymentMethod === "Wallet" && <Wallet className="w-4 h-4 text-[#6E5D57]" />}
                      <div>
                        <span className="font-semibold text-[#1D1D1D] text-xs block">
                          {pay.paymentMethod}
                        </span>
                        <span className="text-[10px] text-[#6E5D57] block font-mono">
                          {pay.methodDetail}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Status Badge */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                        pay.status === "Success"
                          ? "bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]/40"
                          : pay.status === "Pending"
                          ? "bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A]/40"
                          : pay.status === "Refunded"
                          ? "bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]/40"
                          : "bg-[#FEE2E2] text-[#B91C1C] border border-[#FCA5A5]/40"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full fill-current" />
                      <span>{pay.status}</span>
                    </span>
                  </td>

                  {/* Date & Time */}
                  <td className="py-3.5 px-4 text-[#6E5D57] text-[11px]">
                    {pay.dateTime}
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => toast.info(`Viewing payment ${pay.id}`)}
                        className="p-1.5 rounded-lg text-[#6E5D57] hover:text-[#5C061D] hover:bg-[#FAF8F6] border border-transparent hover:border-[#E8D8D3] transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => toast.info(`More options for ${pay.id}`)}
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
          <span>Showing 1 to 8 of 452 payments</span>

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
              57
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
