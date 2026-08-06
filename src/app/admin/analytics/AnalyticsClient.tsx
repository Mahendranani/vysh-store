"use client";

import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  AreaChart,
  Area,
} from "recharts";
import {
  Calendar,
  IndianRupee,
  ShoppingBag,
  Users,
  BarChart3,
  ArrowUpRight,
  ChevronRight,
  TrendingUp,
} from "lucide-react";
import { useRouter } from "next/navigation";

// Daily Revenue Data for 01 Aug - 06 Aug
const DAILY_REVENUE_DATA = [
  { date: "01 Aug", revenue: 20000 },
  { date: "02 Aug", revenue: 42000 },
  { date: "03 Aug", revenue: 28000 },
  { date: "04 Aug", revenue: 54680 },
  { date: "05 Aug", revenue: 38000 },
  { date: "06 Aug", revenue: 78500 },
];

// Sales by Channel Donut Data
const SALES_CHANNEL_DATA = [
  { name: "Website", value: 1645300, percentage: "66.1%", color: "#5C061D" },
  { name: "WhatsApp", value: 428700, percentage: "17.2%", color: "#16A34A" },
  { name: "Instagram", value: 235600, percentage: "9.5%", color: "#EA580C" },
  { name: "Facebook", value: 128900, percentage: "5.2%", color: "#2563EB" },
  { name: "Others", value: 49060, percentage: "2.0%", color: "#7E22CE" },
];

// Daily Orders Data
const DAILY_ORDERS_DATA = [
  { day: "01 Aug", orders: 180 },
  { day: "02 Aug", orders: 190 },
  { day: "03 Aug", orders: 162 },
  { day: "04 Aug", orders: 210 },
  { day: "05 Aug", orders: 230 },
  { day: "06 Aug", orders: 276 },
];

export function AnalyticsClient() {
  const router = useRouter();
  const [dateRange] = useState("01 Aug, 2026 - 06 Aug, 2026");

  return (
    <div className="space-y-6">
      
      {/* ─── HEADER & DATE RANGE (Matches analytics page design.jpg) ───────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1D1D] tracking-wide">
            Analytics
          </h1>
          <p className="text-xs text-[#6E5D57] mt-1 font-sans">
            Overview of your store performance and key metrics.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-semibold text-[#1D1D1D] shadow-2xs cursor-pointer">
          <Calendar className="w-4 h-4 text-[#5C061D]" />
          <span>{dateRange}</span>
          <span className="text-[#888888] text-[10px]">▼</span>
        </div>
      </div>

      {/* ─── TOP 4 METRIC CARDS WITH SPARK LINES (Matches Image 2 Exactly) ─── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        
        {/* Card 1: Total Revenue */}
        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs flex items-center justify-between">
          <div className="space-y-1">
            <div className="w-7 h-7 rounded-xl bg-[#F5F0FF] text-purple-600 flex items-center justify-center">
              <IndianRupee className="w-3.5 h-3.5" />
            </div>
            <span className="text-[11px] font-semibold text-[#6E5D57] block">Total Revenue</span>
            <div className="text-2xl font-bold font-serif text-[#1D1D1D]">₹24,87,560</div>
            <span className="text-[10px] text-green-600 font-bold block">↑ 18.6% vs 25 Jul - 31 Jul</span>
          </div>
          <div className="w-16 h-10 opacity-70">
            <svg viewBox="0 0 100 40" className="w-full h-full stroke-purple-500 fill-none stroke-2">
              <path d="M0 30 Q25 10, 50 25 T100 5" />
            </svg>
          </div>
        </div>

        {/* Card 2: Total Orders */}
        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs flex items-center justify-between">
          <div className="space-y-1">
            <div className="w-7 h-7 rounded-xl bg-[#F0FDF4] text-green-600 flex items-center justify-center">
              <ShoppingBag className="w-3.5 h-3.5" />
            </div>
            <span className="text-[11px] font-semibold text-[#6E5D57] block">Total Orders</span>
            <div className="text-2xl font-bold font-serif text-[#1D1D1D]">1,248</div>
            <span className="text-[10px] text-green-600 font-bold block">↑ 14.3% vs 25 Jul - 31 Jul</span>
          </div>
          <div className="w-16 h-10 opacity-70">
            <svg viewBox="0 0 100 40" className="w-full h-full stroke-green-500 fill-none stroke-2">
              <path d="M0 25 Q25 35, 50 15 T100 8" />
            </svg>
          </div>
        </div>

        {/* Card 3: Total Customers */}
        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs flex items-center justify-between">
          <div className="space-y-1">
            <div className="w-7 h-7 rounded-xl bg-[#EFF6FF] text-blue-600 flex items-center justify-center">
              <Users className="w-3.5 h-3.5" />
            </div>
            <span className="text-[11px] font-semibold text-[#6E5D57] block">Total Customers</span>
            <div className="text-2xl font-bold font-serif text-[#1D1D1D]">2,386</div>
            <span className="text-[10px] text-green-600 font-bold block">↑ 16.7% vs 25 Jul - 31 Jul</span>
          </div>
          <div className="w-16 h-10 opacity-70">
            <svg viewBox="0 0 100 40" className="w-full h-full stroke-blue-500 fill-none stroke-2">
              <path d="M0 35 Q25 20, 50 20 T100 10" />
            </svg>
          </div>
        </div>

        {/* Card 4: Avg. Order Value */}
        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs flex items-center justify-between">
          <div className="space-y-1">
            <div className="w-7 h-7 rounded-xl bg-[#FFF7ED] text-orange-600 flex items-center justify-center">
              <BarChart3 className="w-3.5 h-3.5" />
            </div>
            <span className="text-[11px] font-semibold text-[#6E5D57] block">Avg. Order Value</span>
            <div className="text-2xl font-bold font-serif text-[#1D1D1D]">₹8,750</div>
            <span className="text-[10px] text-green-600 font-bold block">↑ 5.8% vs 25 Jul - 31 Jul</span>
          </div>
          <div className="w-16 h-10 opacity-70">
            <svg viewBox="0 0 100 40" className="w-full h-full stroke-orange-500 fill-none stroke-2">
              <path d="M0 20 Q25 5, 50 30 T100 12" />
            </svg>
          </div>
        </div>

      </div>

      {/* ─── ROW 1: REVENUE OVERVIEW & SALES BY CHANNEL ─────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Revenue Overview Area Chart (7 Cols) */}
        <div className="lg:col-span-7 bg-white border border-[#E8D8D3] rounded-2xl p-5 space-y-4 shadow-2xs">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-serif font-bold text-[#1D1D1D]">Revenue Overview</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xl font-bold font-serif text-[#1D1D1D]">₹24,87,560</span>
                <span className="text-[11px] text-green-600 font-bold">↑ 18.6% vs 25 Jul - 31 Jul</span>
              </div>
            </div>
            <select className="px-3 py-1.5 bg-white border border-[#E8D8D3] text-xs text-[#1D1D1D] rounded-xl outline-none cursor-pointer">
              <option>Daily</option>
              <option>Weekly</option>
              <option>Monthly</option>
            </select>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DAILY_REVENUE_DATA}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5C061D" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#5C061D" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#888888" fontSize={10} tickLine={false} />
                <YAxis stroke="#888888" fontSize={10} tickLine={false} tickFormatter={(v) => `₹${v / 1000}K`} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#FFFFFF", borderColor: "#E8D8D3", borderRadius: "12px", color: "#1D1D1D", fontSize: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
                  formatter={(val: any) => [`₹${Number(val).toLocaleString("en-IN")}`, "Revenue"]}
                />
                <Area type="monotone" dataKey="revenue" stroke="#5C061D" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" dot={{ r: 3, fill: "#5C061D" }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sales by Channel Donut Chart (5 Cols) */}
        <div className="lg:col-span-5 bg-white border border-[#E8D8D3] rounded-2xl p-5 space-y-4 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-serif font-bold text-[#1D1D1D]">Sales by Channel</h3>
            <select className="px-3 py-1.5 bg-white border border-[#E8D8D3] text-xs text-[#1D1D1D] rounded-xl outline-none cursor-pointer">
              <option>This Week</option>
              <option>This Month</option>
            </select>
          </div>

          <div className="flex items-center justify-center relative h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={SALES_CHANNEL_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={78}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {SALES_CHANNEL_DATA.map((entry, idx) => (
                    <Cell key={`cell-${idx}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] text-[#6E5D57]">Total Sales</span>
              <span className="text-sm font-bold font-serif text-[#1D1D1D]">₹24,87,560</span>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-[#F0E2DE]">
            {SALES_CHANNEL_DATA.map((ch) => (
              <div key={ch.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ch.color }} />
                  <span className="text-[#1D1D1D] font-medium">{ch.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-[#1D1D1D]">₹{ch.value.toLocaleString("en-IN")}</span>
                  <span className="text-[#6E5D57] text-[11px] w-10 text-right">{ch.percentage}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ─── ROW 2: TOP SELLING PRODUCTS + ORDERS OVERVIEW + CUSTOMER INSIGHTS ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Top Selling Products List (4 Cols) */}
        <div className="lg:col-span-4 bg-white border border-[#E8D8D3] rounded-2xl p-5 space-y-4 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-serif font-bold text-[#1D1D1D]">Top Selling Products</h3>
              <select className="px-2.5 py-1 bg-white border border-[#E8D8D3] text-xs text-[#1D1D1D] rounded-xl outline-none cursor-pointer">
                <option>This Week</option>
                <option>This Month</option>
              </select>
            </div>

            <div className="space-y-3">
              {[
                { name: "Peacock Design Necklace", orders: "245 Orders", rev: "₹4,58,700", pct: "18.4%", img: "/category-cards/necklaces.png" },
                { name: "Floral Gold Earrings", orders: "198 Orders", rev: "₹3,65,400", pct: "14.7%", img: "/category-cards/earrings.png" },
                { name: "Traditional Gold Bangle", orders: "176 Orders", rev: "₹3,12,800", pct: "12.6%", img: "/category-cards/bangles.png" },
                { name: "Gold Bracelet", orders: "142 Orders", rev: "₹2,45,600", pct: "9.9%", img: "/category-cards/bracelets.png" },
                { name: "Diamond Solitaire Ring", orders: "115 Orders", rev: "₹2,18,900", pct: "8.8%", img: "/category-cards/rings.png" },
              ].map((p, i) => (
                <div key={i} className="flex items-center justify-between text-xs py-1">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#FAF8F6] p-1 flex items-center justify-center border border-[#E8D8D3] shrink-0">
                      <img src={p.img} alt={p.name} className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1D1D1D] truncate max-w-[120px]">{p.name}</h4>
                      <span className="text-[10px] text-[#6E5D57] font-sans tabular-nums">{p.orders}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-[#1D1D1D] block">{p.rev}</span>
                    <span className="text-[10px] text-[#6E5D57]">{p.pct}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => router.push("/admin/products")}
            className="text-xs font-semibold text-[#5C061D] hover:underline inline-flex items-center gap-1 pt-2 border-t border-[#F0E2DE] cursor-pointer"
          >
            <span>View all products</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Orders Overview Bar Chart (4 Cols) */}
        <div className="lg:col-span-4 bg-white border border-[#E8D8D3] rounded-2xl p-5 space-y-4 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-serif font-bold text-[#1D1D1D]">Orders Overview</h3>
              <select className="px-2.5 py-1 bg-white border border-[#E8D8D3] text-xs text-[#1D1D1D] rounded-xl outline-none cursor-pointer">
                <option>This Week</option>
                <option>This Month</option>
              </select>
            </div>

            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DAILY_ORDERS_DATA}>
                  <XAxis dataKey="day" stroke="#888888" fontSize={10} tickLine={false} />
                  <YAxis stroke="#888888" fontSize={10} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#FFFFFF", borderColor: "#E8D8D3", borderRadius: "12px", color: "#1D1D1D", fontSize: "12px" }} />
                  <Bar dataKey="orders" fill="#5C061D" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center text-xs pt-3 border-t border-[#F0E2DE]">
              <div className="p-2 bg-[#F0FDF4] rounded-xl border border-[#86EFAC]/40">
                <span className="text-[10px] text-[#6E5D57] block">Delivered</span>
                <span className="font-bold text-green-700 text-sm">832</span>
              </div>
              <div className="p-2 bg-[#FFF7ED] rounded-xl border border-[#FFEDD5]">
                <span className="text-[10px] text-[#6E5D57] block">Processing</span>
                <span className="font-bold text-orange-700 text-sm">284</span>
              </div>
              <div className="p-2 bg-[#FEE2E2] rounded-xl border border-[#FCA5A5]/40">
                <span className="text-[10px] text-[#6E5D57] block">Cancelled</span>
                <span className="font-bold text-red-700 text-sm">78</span>
              </div>
              <div className="p-2 bg-[#EFF6FF] rounded-xl border border-[#BFDBFE]">
                <span className="text-[10px] text-[#6E5D57] block">Returned</span>
                <span className="font-bold text-blue-700 text-sm">54</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => router.push("/admin/orders")}
            className="text-xs font-semibold text-[#5C061D] hover:underline inline-flex items-center gap-1 pt-2 border-t border-[#F0E2DE] cursor-pointer"
          >
            <span>View all orders</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Customer Insights (4 Cols) */}
        <div className="lg:col-span-4 bg-white border border-[#E8D8D3] rounded-2xl p-5 space-y-4 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-serif font-bold text-[#1D1D1D]">Customer Insights</h3>
              <select className="px-2.5 py-1 bg-white border border-[#E8D8D3] text-xs text-[#1D1D1D] rounded-xl outline-none cursor-pointer">
                <option>This Week</option>
                <option>This Month</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs mb-3">
              <div className="p-3 bg-[#FFF9F8] rounded-xl border border-[#E8D8D3]">
                <span className="text-[10px] text-[#6E5D57] block">New Customers</span>
                <span className="font-bold text-[#1D1D1D] text-lg block my-0.5">356</span>
                <span className="text-[10px] text-green-700 font-bold block">↑ 18.6%</span>
              </div>
              <div className="p-3 bg-[#FFF9F8] rounded-xl border border-[#E8D8D3]">
                <span className="text-[10px] text-[#6E5D57] block">Returning Customers</span>
                <span className="font-bold text-[#1D1D1D] text-lg block my-0.5">1,248</span>
                <span className="text-[10px] text-green-700 font-bold block">↑ 12.4%</span>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#F0E2DE]">
              <span className="text-[11px] font-bold text-[#6E5D57] block">Top Locations</span>
              {[
                { city: "Bangalore", orders: "324", sales: "₹6,45,300" },
                { city: "Hyderabad", orders: "268", sales: "₹4,87,600" },
                { city: "Mumbai", orders: "210", sales: "₹3,98,200" },
                { city: "Chennai", orders: "176", sales: "₹2,98,700" },
                { city: "Pune", orders: "142", sales: "₹2,18,400" },
              ].map((loc, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs">
                  <span className="text-[#1D1D1D] font-medium">{loc.city}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-[#6E5D57] text-[10px]">{loc.orders} Orders</span>
                    <span className="font-bold text-[#1D1D1D]">{loc.sales}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => router.push("/admin/customers")}
            className="text-xs font-semibold text-[#5C061D] hover:underline inline-flex items-center gap-1 pt-2 border-t border-[#F0E2DE] cursor-pointer"
          >
            <span>View full report</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

    </div>
  );
}
