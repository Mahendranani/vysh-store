"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { useAdminAuthStore } from "@/store/useAdminAuthStore";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminTopbar } from "@/components/admin/AdminTopbar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { sidebarCollapsed } = useAdminAuthStore();

  // If on login page, render full screen without layout shell
  if (pathname === "/admin/login") {
    return (
      <div className="min-h-screen bg-[#160408] selection:bg-[#5C061D] selection:text-[#D4AF37]">
        {children}
      </div>
    );
  }

  // Dashboard page gets dark luxury canvas background matching dashboard page.jpg (Image 2)
  // All other admin pages get clean light luxury canvas background matching products-allproducts page design.jpg (Image 1 design)
  const isDashboardPage = pathname === "/admin" || pathname === "/admin/dashboard";

  return (
    <div
      className={`min-h-screen selection:bg-[#5C061D] selection:text-[#D4AF37] ${
        isDashboardPage
          ? "bg-[#100306] text-white"
          : "bg-[#FAF8F6] text-[#1D1D1D]"
      }`}
    >
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Container */}
      <div
        className={`transition-all duration-300 min-h-screen flex flex-col pl-0 ${
          sidebarCollapsed ? "lg:pl-20" : "lg:pl-64"
        }`}
      >
        {/* Topbar */}
        <AdminTopbar />

        {/* Content Body */}
        <main
          className={`flex-1 p-3 sm:p-5 lg:p-8 transition-colors ${
            isDashboardPage
              ? "bg-[#1A030A] text-white"
              : "bg-[#FAF8F6] text-[#1D1D1D]"
          }`}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
