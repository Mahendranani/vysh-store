"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ADMIN_DASHBOARD_STATS,
  REVENUE_CHART_DATA,
  ORDER_STATUS_DONUT,
  ADMIN_ORDERS,
} from "@/data/adminMockData";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  TrendingUp,
  ShoppingBag,
  Package,
  Users,
  PlusCircle,
  Tag,
  ImageIcon,
  Calendar,
  ChevronRight,
  Sparkles,
  AlertTriangle,
  MessageSquare,
  Truck,
} from "lucide-react";
import { toast } from "sonner";

export function DashboardClient() {
  const [timeFilter, setTimeFilter] = useState("This Month");

  return (
    <div className="space-y-6">
      
      {/* ─── PAGE HEADER & DATE RANGE FILTER ─────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wide">
            Dashboard
          </h1>
          <p className="text-xs text-white/70 mt-1 font-sans">
            Welcome back, Admin! Here&apos;s what&apos;s happening with your store today.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#2C0812] border border-[#3A0212] rounded-xl text-xs font-semibold text-[#D4AF37]">
            <Calendar className="w-4 h-4" />
            <span>May 21, 2025 - May 21, 2025</span>
          </div>
        </div>
      </div>

      {/* ─── STAT CARDS GRID (6 CARDS MATCHING DESIGN) ────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
        {ADMIN_DASHBOARD_STATS.map((stat, idx) => (
          <div
            key={idx}
            className="p-4 bg-[#24040E] border border-[#3A0212] rounded-2xl space-y-2 relative overflow-hidden group hover:border-[#D4AF37]/40 transition-colors shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-white/70">
                {stat.title}
              </span>
              <div className="w-7 h-7 rounded-lg bg-[#5C061D] flex items-center justify-center text-[#D4AF37]">
                <ShoppingBag className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="text-lg sm:text-xl font-bold text-white font-serif">
              {stat.value}
            </div>

            <div className="text-[10px] flex items-center gap-1">
              <span
                className={`font-bold ${
                  stat.isPositive ? "text-green-400" : "text-red-400"
                }`}
              >
                {stat.change}
              </span>
              <span className="text-white/50">{stat.period}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ─── MIDDLE ROW: REVENUE AREA CHART + ORDER STATUS DONUT + QUICK ACTIONS ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Revenue Overview Area Chart (5 Cols) */}
        <div className="lg:col-span-5 bg-[#24040E] border border-[#3A0212] rounded-2xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-serif font-bold text-white">
                Revenue Overview
              </h3>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-xl font-bold font-serif text-[#D4AF37]">
                  ₹24,58,750
                </span>
                <span className="text-xs text-green-400 font-bold">
                  ↑ 18.6% vs last month
                </span>
              </div>
            </div>

            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="px-2.5 py-1 bg-[#160408] border border-[#3A0212] text-xs text-white rounded-lg outline-none"
            >
              <option>This Month</option>
              <option>Last Month</option>
              <option>This Year</option>
            </select>
          </div>

          {/* Area Chart */}
          <div className="h-56 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_CHART_DATA}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#5C061D" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#6E5D57" fontSize={10} tickLine={false} />
                <YAxis stroke="#6E5D57" fontSize={10} tickLine={false} tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#160408", borderColor: "#7A0A28", borderRadius: "12px", color: "#fff", fontSize: "12px" }}
                  formatter={(value: any) => [`₹${Number(value).toLocaleString("en-IN")}`, "Revenue"]}
                />
                <Area type="monotone" dataKey="revenue" stroke="#D4AF37" strokeWidth={2.5} fillOpacity={1} fill="url(#revenueGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Order Status Donut Chart (4 Cols) */}
        <div className="lg:col-span-4 bg-[#24040E] border border-[#3A0212] rounded-2xl p-5 space-y-4 shadow-lg flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-serif font-bold text-white">
              Order Status
            </h3>
            <span className="text-xs text-[#D4AF37] font-mono font-bold">1,258 Total</span>
          </div>

          {/* Donut Chart */}
          <div className="flex items-center justify-center relative h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ORDER_STATUS_DONUT}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {ORDER_STATUS_DONUT.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-lg font-bold font-serif text-white">1,258</span>
              <span className="text-[10px] text-white/60">Total Orders</span>
            </div>
          </div>

          {/* Legend Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-[#3A0212]">
            {ORDER_STATUS_DONUT.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-white/80 text-[11px] truncate">{item.name}</span>
                <span className="text-[10px] text-white/50 ml-auto">{item.percentage}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions Panel (3 Cols) */}
        <div className="lg:col-span-3 bg-[#24040E] border border-[#3A0212] rounded-2xl p-5 space-y-3 shadow-lg">
          <h3 className="text-sm font-serif font-bold text-white">
            Quick Actions
          </h3>

          <div className="space-y-2">
            <Link
              href="/admin/products/add"
              className="w-full flex items-center justify-between p-2.5 bg-[#160408] border border-[#3A0212] rounded-xl text-xs text-white hover:border-[#D4AF37]/50 hover:bg-[#5C061D]/30 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <PlusCircle className="w-4 h-4 text-[#D4AF37]" />
                <span>Add New Product</span>
              </div>
              <ChevronRight className="w-4 h-4 text-white/40" />
            </Link>

            <Link
              href="/admin/offers"
              className="w-full flex items-center justify-between p-2.5 bg-[#160408] border border-[#3A0212] rounded-xl text-xs text-white hover:border-[#D4AF37]/50 hover:bg-[#5C061D]/30 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Tag className="w-4 h-4 text-[#D4AF37]" />
                <span>Create Offer</span>
              </div>
              <ChevronRight className="w-4 h-4 text-white/40" />
            </Link>

            <Link
              href="/admin/banners"
              className="w-full flex items-center justify-between p-2.5 bg-[#160408] border border-[#3A0212] rounded-xl text-xs text-white hover:border-[#D4AF37]/50 hover:bg-[#5C061D]/30 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <ImageIcon className="w-4 h-4 text-[#D4AF37]" />
                <span>Upload Banner</span>
              </div>
              <ChevronRight className="w-4 h-4 text-white/40" />
            </Link>

            <Link
              href="/admin/orders"
              className="w-full flex items-center justify-between p-2.5 bg-[#160408] border border-[#3A0212] rounded-xl text-xs text-white hover:border-[#D4AF37]/50 hover:bg-[#5C061D]/30 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Package className="w-4 h-4 text-[#D4AF37]" />
                <span>Manage Orders</span>
              </div>
              <ChevronRight className="w-4 h-4 text-white/40" />
            </Link>

            <Link
              href="/admin/collections"
              className="w-full flex items-center justify-between p-2.5 bg-[#160408] border border-[#3A0212] rounded-xl text-xs text-white hover:border-[#D4AF37]/50 hover:bg-[#5C061D]/30 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span>Add Collection</span>
              </div>
              <ChevronRight className="w-4 h-4 text-white/40" />
            </Link>

            <Link
              href="/admin/analytics"
              className="w-full flex items-center justify-between p-2.5 bg-[#160408] border border-[#3A0212] rounded-xl text-xs text-white hover:border-[#D4AF37]/50 hover:bg-[#5C061D]/30 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
                <span>View Reports</span>
              </div>
              <ChevronRight className="w-4 h-4 text-white/40" />
            </Link>
          </div>
        </div>

      </div>

      {/* ─── BOTTOM ROW: RECENT ORDERS + TOP PRODUCTS + STORE OVERVIEW ALERTS ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Recent Orders Table (5 Cols) */}
        <div className="lg:col-span-5 bg-[#24040E] border border-[#3A0212] rounded-2xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-serif font-bold text-white">
              Recent Orders
            </h3>
            <Link href="/admin/orders" className="text-xs text-[#D4AF37] hover:underline flex items-center gap-1 font-semibold">
              View All Orders →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-[10px] uppercase font-bold text-white/50 border-b border-[#3A0212] pb-2">
                <tr>
                  <th className="pb-2">Order ID</th>
                  <th className="pb-2">Customer</th>
                  <th className="pb-2">Amount</th>
                  <th className="pb-2">Status</th>
                  <th className="pb-2 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3A0212]">
                {ADMIN_ORDERS.slice(0, 5).map((ord) => (
                  <tr key={ord.id} className="hover:bg-[#160408]/50 transition-colors">
                    <td className="py-2.5 font-bold text-[#D4AF37] font-mono">{ord.id}</td>
                    <td className="py-2.5 font-medium text-white">{ord.customer}</td>
                    <td className="py-2.5 font-semibold text-white">₹{ord.amount.toLocaleString("en-IN")}</td>
                    <td className="py-2.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          ord.status === "Delivered"
                            ? "bg-green-950 text-green-400 border border-green-800"
                            : ord.status === "Processing"
                            ? "bg-yellow-950 text-yellow-400 border border-yellow-800"
                            : ord.status === "Pending"
                            ? "bg-blue-950 text-blue-400 border border-blue-800"
                            : "bg-red-950 text-red-400 border border-red-800"
                        }`}
                      >
                        {ord.status}
                      </span>
                    </td>
                    <td className="py-2.5 text-right text-white/50 text-[10px]">{ord.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Selling Products (4 Cols) */}
        <div className="lg:col-span-4 bg-[#24040E] border border-[#3A0212] rounded-2xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-serif font-bold text-white">
              Top Selling Products
            </h3>
            <Link href="/admin/products" className="text-xs text-[#D4AF37] hover:underline flex items-center gap-1 font-semibold">
              View All Products →
            </Link>
          </div>

          <div className="space-y-3">
            {[
              { name: "Gold Floral Necklace", sold: 245, revenue: "₹4,58,750", image: "/category-cards/necklaces.png" },
              { name: "Divine Lakshmi Pendant", sold: 189, revenue: "₹3,24,560", image: "/category-cards/pendent.png" },
              { name: "Diamond Stud Earrings", sold: 167, revenue: "₹2,85,430", image: "/category-cards/earrings.png" },
              { name: "Traditional Gold Bangles", sold: 143, revenue: "₹2,15,230", image: "/category-cards/bangles.png" },
              { name: "Elegant Gold Ring", sold: 128, revenue: "₹1,95,680", image: "/category-cards/rings.png" },
            ].map((prod, i) => (
              <div key={i} className="flex items-center justify-between p-2 bg-[#160408] border border-[#3A0212] rounded-xl text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#FAF8F6] p-1 flex items-center justify-center shrink-0 border border-[#E8D8D3]">
                    <img src={prod.image} alt={prod.name} className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <span className="font-semibold text-white block">{prod.name}</span>
                    <span className="text-[10px] text-white/50 font-sans tabular-nums">{prod.sold} sold</span>
                  </div>
                </div>
                <span className="font-bold text-[#D4AF37] text-xs font-sans tabular-nums">{prod.revenue}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Store Overview Alerts Card (3 Cols) */}
        <div className="lg:col-span-3 bg-[#24040E] border border-[#3A0212] rounded-2xl p-5 space-y-3 shadow-lg">
          <h3 className="text-sm font-serif font-bold text-white">
            Store Overview
          </h3>

          <div className="space-y-2">
            <Link
              href="/admin/inventory"
              className="flex items-center justify-between p-3 bg-[#160408] border border-[#3A0212] rounded-xl text-xs text-white hover:border-[#D4AF37]/40 transition-colors"
            >
              <div className="flex items-center gap-2.5 text-yellow-400">
                <AlertTriangle className="w-4 h-4" />
                <span className="text-white">Low Stock Products</span>
              </div>
              <span className="font-bold text-[#D4AF37]">34 ›</span>
            </Link>

            <Link
              href="/admin/reviews"
              className="flex items-center justify-between p-3 bg-[#160408] border border-[#3A0212] rounded-xl text-xs text-white hover:border-[#D4AF37]/40 transition-colors"
            >
              <div className="flex items-center gap-2.5 text-blue-400">
                <MessageSquare className="w-4 h-4" />
                <span className="text-white">Pending Reviews</span>
              </div>
              <span className="font-bold text-[#D4AF37]">17 ›</span>
            </Link>

            <Link
              href="/admin/offers"
              className="flex items-center justify-between p-3 bg-[#160408] border border-[#3A0212] rounded-xl text-xs text-white hover:border-[#D4AF37]/40 transition-colors"
            >
              <div className="flex items-center gap-2.5 text-green-400">
                <Tag className="w-4 h-4" />
                <span className="text-white">Active Offers</span>
              </div>
              <span className="font-bold text-[#D4AF37]">6 ›</span>
            </Link>

            <Link
              href="/admin/orders"
              className="flex items-center justify-between p-3 bg-[#160408] border border-[#3A0212] rounded-xl text-xs text-white hover:border-[#D4AF37]/40 transition-colors"
            >
              <div className="flex items-center gap-2.5 text-purple-400">
                <Truck className="w-4 h-4" />
                <span className="text-white">Pending Deliveries</span>
              </div>
              <span className="font-bold text-[#D4AF37]">28 ›</span>
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}
