"use client";

import React, { useState } from "react";
import {
  Upload,
  Plus,
  Search,
  Filter,
  RotateCcw,
  Folder,
  MoreVertical,
  Image as ImageIcon,
  Video,
  FileText,
  HardDrive,
  Trash2,
  FolderInput,
  Download,
  LayoutGrid,
  List,
  Play,
} from "lucide-react";
import { toast } from "sonner";

interface MediaItem {
  id: string;
  name: string;
  type: "JPG" | "PNG" | "WEBP" | "MP4" | "PDF";
  category: "Banners" | "Products" | "Collections" | "Icons" | "Documents" | "Others";
  size: string;
  date: string;
  url: string;
  tagColor: string;
}

const MOCK_MEDIA_ITEMS: MediaItem[] = [
  {
    id: "m-1",
    name: "rakhi-banner.png",
    type: "JPG",
    category: "Banners",
    size: "2.45 MB",
    date: "06 Aug, 2026",
    url: "/hero-page-banners/rakhi-banner.png",
    tagColor: "bg-[#F5F0FF] text-[#7E22CE] border-[#E9D5FF]",
  },
  {
    id: "m-2",
    name: "earrings-floral.png",
    type: "PNG",
    category: "Products",
    size: "1.28 MB",
    date: "06 Aug, 2026",
    url: "/category-cards/earrings.png",
    tagColor: "bg-[#F0FDF4] text-[#15803D] border-[#86EFAC]",
  },
  {
    id: "m-3",
    name: "ring-diamond.png",
    type: "JPG",
    category: "Products",
    size: "1.76 MB",
    date: "06 Aug, 2026",
    url: "/category-cards/rings.png",
    tagColor: "bg-[#F0FDF4] text-[#15803D] border-[#86EFAC]",
  },
  {
    id: "m-4",
    name: "pearl-collection.png",
    type: "PNG",
    category: "Collections",
    size: "1.82 MB",
    date: "06 Aug, 2026",
    url: "/hero-page-banners/pearl-collection.png",
    tagColor: "bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]",
  },
  {
    id: "m-5",
    name: "vysh-logo.png",
    type: "PNG",
    category: "Others",
    size: "512 KB",
    date: "06 Aug, 2026",
    url: "/logo.png",
    tagColor: "bg-[#F3F4F6] text-[#374151] border-[#E5E7EB]",
  },
  {
    id: "m-6",
    name: "necklaces-hero.png",
    type: "JPG",
    category: "Products",
    size: "2.15 MB",
    date: "06 Aug, 2026",
    url: "/category-cards/necklaces.png",
    tagColor: "bg-[#F0FDF4] text-[#15803D] border-[#86EFAC]",
  },
  {
    id: "m-7",
    name: "bangle-traditional.png",
    type: "WEBP",
    category: "Products",
    size: "1.05 MB",
    date: "05 Aug, 2026",
    url: "/category-cards/bangles.png",
    tagColor: "bg-[#F0FDF4] text-[#15803D] border-[#86EFAC]",
  },
  {
    id: "m-8",
    name: "just-dropped.png",
    type: "JPG",
    category: "Banners",
    size: "2.35 MB",
    date: "05 Aug, 2026",
    url: "/hero-page-banners/just-dropped-banner.png",
    tagColor: "bg-[#F5F0FF] text-[#7E22CE] border-[#E9D5FF]",
  },
  {
    id: "m-9",
    name: "pendent-item.png",
    type: "PNG",
    category: "Icons",
    size: "128 KB",
    date: "05 Aug, 2026",
    url: "/category-cards/pendent.png",
    tagColor: "bg-[#FFF7ED] text-[#C2410C] border-[#FFEDD5]",
  },
  {
    id: "m-10",
    name: "mangalsutra-card.png",
    type: "PNG",
    category: "Icons",
    size: "165 KB",
    date: "05 Aug, 2026",
    url: "/category-cards/mangalsutra.png",
    tagColor: "bg-[#FFF7ED] text-[#C2410C] border-[#FFEDD5]",
  },
  {
    id: "m-11",
    name: "catalogue-2026.png",
    type: "PNG",
    category: "Documents",
    size: "3.45 MB",
    date: "05 Aug, 2026",
    url: "/category-cards/new-arrivals.png",
    tagColor: "bg-[#FEF2F2] text-[#991B1B] border-[#FCA5A5]",
  },
  {
    id: "m-12",
    name: "customized-banner.png",
    type: "JPG",
    category: "Banners",
    size: "1.85 MB",
    date: "05 Aug, 2026",
    url: "/hero-page-banners/customized-banner.png",
    tagColor: "bg-[#F5F0FF] text-[#7E22CE] border-[#E9D5FF]",
  },
];

export function MediaClient() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [folderFilter, setFolderFilter] = useState("All Folders");

  const filteredMedia = MOCK_MEDIA_ITEMS.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "All Types" || m.type === typeFilter;
    const matchesFolder = folderFilter === "All Folders" || m.category === folderFilter;
    return matchesSearch && matchesType && matchesFolder;
  });

  return (
    <div className="space-y-6">
      
      {/* ─── HEADER BAR (Matches media library pahe design.jpg) ─────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1D1D] tracking-wide">
            Media Library
          </h1>
          <p className="text-xs text-[#6E5D57] mt-1 font-sans">
            Manage all your images, videos and documents.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => toast.info("Opening File Uploader...")}
            className="px-4 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-semibold text-[#1D1D1D] hover:bg-[#FFF9F8] transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#5C061D]" />
            <span>Upload Files</span>
          </button>

          <button
            onClick={() => toast.success("New Folder Created")}
            className="px-4.5 py-2.5 bg-[#5C061D] hover:bg-[#7A0A28] text-white font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4 text-white" />
            <span>New Folder</span>
          </button>
        </div>
      </div>

      {/* ─── TOP 5 STAT METRIC CARDS (Matches Image 2 Exactly) ──────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Total Files</span>
            <div className="w-7 h-7 rounded-xl bg-[#F5F0FF] text-purple-600 flex items-center justify-center">
              <ImageIcon className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">1,248</div>
          <span className="text-[10px] text-[#6E5D57]">All Media</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Images</span>
            <div className="w-7 h-7 rounded-xl bg-[#F0FDF4] text-green-600 flex items-center justify-center">
              <ImageIcon className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">1,082</div>
          <span className="text-[10px] text-green-600 font-semibold">86.8% of total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Videos</span>
            <div className="w-7 h-7 rounded-xl bg-[#FFF7ED] text-orange-600 flex items-center justify-center">
              <Video className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">96</div>
          <span className="text-[10px] text-[#6E5D57]">7.7% of total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Documents</span>
            <div className="w-7 h-7 rounded-xl bg-[#EFF6FF] text-blue-600 flex items-center justify-center">
              <FileText className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-2xl font-bold font-serif text-[#1D1D1D]">42</div>
          <span className="text-[10px] text-[#6E5D57]">3.4% of total</span>
        </div>

        <div className="bg-white border border-[#E8D8D3] rounded-2xl p-4 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#6E5D57]">Storage Used</span>
            <div className="w-7 h-7 rounded-xl bg-[#FEE2E2] text-red-600 flex items-center justify-center">
              <HardDrive className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl font-bold font-serif text-[#1D1D1D]">2.48 GB <span className="text-xs text-[#6E5D57]">/ 10 GB</span></div>
          <div className="w-full bg-[#FAF8F6] rounded-full h-1.5 overflow-hidden border border-[#E8D8D3]">
            <div className="bg-[#5C061D] h-full rounded-full w-[24.8%]" />
          </div>
          <span className="text-[10px] text-[#6E5D57] block">2.48% used</span>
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
              placeholder="Search media..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] placeholder:text-[#888888] focus:outline-none focus:border-[#5C061D]"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
          >
            <option>All Types</option>
            <option>JPG</option>
            <option>PNG</option>
            <option>WEBP</option>
            <option>MP4</option>
            <option>PDF</option>
          </select>

          <select
            value={folderFilter}
            onChange={(e) => setFolderFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer"
          >
            <option>All Folders</option>
            <option>Banners</option>
            <option>Products</option>
            <option>Collections</option>
            <option>Icons</option>
            <option>Documents</option>
            <option>Others</option>
          </select>

          <select className="px-3 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-medium text-[#1D1D1D] outline-none cursor-pointer">
            <option>Date Added</option>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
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
              setTypeFilter("All Types");
              setFolderFilter("All Folders");
            }}
            className="px-3 py-2 text-xs font-semibold text-[#6E5D57] hover:text-[#5C061D] flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* ─── FOLDERS SECTION (Matches Image 2 Exactly) ─────────────────────── */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-serif font-bold text-[#1D1D1D] text-sm">Folders (6)</h3>
          <button className="text-xs font-semibold text-[#5C061D] hover:underline cursor-pointer">
            View all folders →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { name: "Banners", count: "128 files" },
            { name: "Products", count: "542 files" },
            { name: "Collections", count: "156 files" },
            { name: "Categories", count: "72 files" },
            { name: "Icons", count: "48 files" },
            { name: "Others", count: "118 files" },
          ].map((f, i) => (
            <div
              key={i}
              className="bg-white border border-[#E8D8D3] rounded-2xl p-3 flex items-center justify-between hover:border-[#5C061D] transition-colors cursor-pointer group shadow-2xs"
            >
              <div className="flex items-center gap-2.5">
                <Folder className="w-5 h-5 text-amber-500 fill-amber-100 shrink-0" />
                <div>
                  <h4 className="font-bold text-[#1D1D1D] text-xs group-hover:text-[#5C061D] transition-colors">
                    {f.name}
                  </h4>
                  <span className="text-[10px] text-[#6E5D57] block">{f.count}</span>
                </div>
              </div>
              <button className="text-[#888888] hover:text-[#1D1D1D] p-1">
                <MoreVertical className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ─── FILES SECTION (Matches Image 2 Exactly) ────────────────────────── */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-serif font-bold text-[#1D1D1D] text-sm">Files (1,248)</h3>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs text-[#6E5D57]">
              <span>Sort by:</span>
              <select className="bg-white border border-[#E8D8D3] text-xs font-semibold text-[#1D1D1D] rounded-lg px-2 py-1 outline-none">
                <option>Newest First</option>
                <option>Oldest First</option>
                <option>Name A-Z</option>
              </select>
            </div>

            <div className="flex items-center bg-white border border-[#E8D8D3] rounded-lg p-0.5">
              <button className="p-1.5 bg-[#5C061D] text-white rounded-md shadow-2xs">
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button className="p-1.5 text-[#6E5D57] hover:text-[#1D1D1D]">
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Media Grid Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {filteredMedia.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#E8D8D3] rounded-2xl overflow-hidden shadow-2xs group hover:border-[#5C061D]/40 transition-all flex flex-col justify-between"
            >
              <div className="p-2.5 flex items-center justify-between">
                <span className="px-2 py-0.5 bg-[#FAF8F6] border border-[#E8D8D3] rounded-md text-[9px] font-bold font-mono text-[#6E5D57]">
                  {item.type}
                </span>
                <div className="flex items-center gap-1">
                  <input type="checkbox" className="accent-[#5C061D] w-3.5 h-3.5 rounded cursor-pointer" />
                  <button className="text-[#888888] hover:text-[#1D1D1D] p-0.5">
                    <MoreVertical className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="aspect-square bg-[#FFF9F8] relative overflow-hidden mx-2.5 rounded-xl border border-[#E8D8D3] flex items-center justify-center">
                {item.type === "MP4" ? (
                  <div className="relative w-full h-full flex items-center justify-center bg-black/5">
                    <img src={item.url} alt={item.name} className="w-full h-full object-cover opacity-80" />
                    <div className="w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center absolute">
                      <Play className="w-4 h-4 fill-white ml-0.5" />
                    </div>
                  </div>
                ) : item.type === "PDF" ? (
                  <div className="flex flex-col items-center justify-center p-4 text-red-600 bg-red-50 w-full h-full">
                    <FileText className="w-10 h-10" />
                    <span className="text-[10px] font-bold mt-1">PDF DOC</span>
                  </div>
                ) : (
                  <img
                    src={item.url}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                )}
              </div>

              <div className="p-2.5 space-y-1">
                <h4 className="font-bold text-[#1D1D1D] text-xs truncate">{item.name}</h4>
                <p className="text-[10px] text-[#6E5D57] font-mono">{item.size} • {item.date}</p>
                <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold border inline-block ${item.tagColor}`}>
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── BOTTOM SELECTION TOOLBAR & PAGINATION BAR ───────────────────────── */}
      <div className="bg-white border border-[#E8D8D3] rounded-2xl p-3.5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#1D1D1D]">
            <input type="checkbox" className="accent-[#5C061D] w-3.5 h-3.5 rounded" />
            <span>0 selected</span>
          </div>

          <div className="h-4 w-px bg-[#E8D8D3]" />

          <button className="px-3 py-1.5 bg-white border border-[#E8D8D3] rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 flex items-center gap-1 cursor-pointer">
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete</span>
          </button>
          <button className="px-3 py-1.5 bg-white border border-[#E8D8D3] rounded-xl text-xs font-semibold text-[#1D1D1D] hover:bg-[#FFF9F8] flex items-center gap-1 cursor-pointer">
            <FolderInput className="w-3.5 h-3.5 text-[#5C061D]" />
            <span>Move</span>
          </button>
          <button className="px-3 py-1.5 bg-white border border-[#E8D8D3] rounded-xl text-xs font-semibold text-[#1D1D1D] hover:bg-[#FFF9F8] flex items-center gap-1 cursor-pointer">
            <Download className="w-3.5 h-3.5 text-[#5C061D]" />
            <span>Download</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-[#6E5D57]">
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
            63
          </button>
          <button className="px-2.5 py-1 bg-white border border-[#E8D8D3] rounded-lg text-[#6E5D57] hover:text-[#1D1D1D] cursor-pointer">
            Next ›
          </button>
        </div>
      </div>

    </div>
  );
}
