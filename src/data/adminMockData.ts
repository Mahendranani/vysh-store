export interface AdminProduct {
  id: string;
  name: string;
  sku: string;
  category: string;
  collection: string;
  price: number;
  salePrice: number;
  stock: number;
  status: "Active" | "Draft" | "Out of Stock" | "Low Stock" | "In Stock";
  tags: string[];
  image: string;
  badge?: string;
  lastUpdated?: string;
}

export interface AdminOrder {
  id: string;
  customer: string;
  customerAvatar?: string;
  email: string;
  phone: string;
  products: { name: string; qty: number; image: string }[];
  amount: number;
  payment: "Razorpay" | "UPI" | "COD" | "PhonePe";
  paymentStatus: "Paid" | "Unpaid";
  status: "Delivered" | "Processing" | "Pending" | "Cancelled" | "Shipped";
  date: string;
  trackingId: string;
  totalItems: number;
}

export interface AdminCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  productsCount: number;
  displayOrder?: number;
  status: "Active" | "Inactive";
  image: string;
}



export interface AdminBanner {
  id: string;
  title: string;
  subtitle?: string;
  location: string;
  device: "desktop" | "mobile" | "both";
  status: "Active" | "Inactive";
  priority: number;
  dateAdded: string;
  image: string;
}

export interface AdminOffer {
  id: string;
  name: string;
  subtitle?: string;
  code: string;
  type: "Percentage" | "Fixed" | "Shipping";
  discount: string;
  discountSubtext?: string;
  minSpend?: number;
  usageCount: number;
  maxUsage: number | string;
  startDate: string;
  endDate: string;
  status: "Active" | "Expired" | "Scheduled";
  badgeBg?: string;
  badgeText?: string;
}

export interface AdminReview {
  id: string;
  title: string;
  comment: string;
  rating: number;
  productName: string;
  productPrice: number;
  productImage: string;
  customerName: string;
  customerPhone: string;
  customerInitials: string;
  verifiedPurchase: boolean;
  date: string;
  status: "Published" | "Pending" | "Rejected";
}

export interface AdminCustomer {
  id: string;
  name: string;
  avatar?: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  valueTier: "High Value" | "Medium Value" | "Low Value";
  lastOrderDate: string;
  status: "Active" | "Inactive";
  group: "VIP" | "Regular" | "New";
  location?: string;
  joinDate?: string;
}

// ─── DASHBOARD STATS ────────────────────────────────────────────────────────
export const ADMIN_DASHBOARD_STATS = [
  { title: "Total Revenue", value: "₹24,58,750", change: "+18.6%", period: "vs last 7 days", isPositive: true },
  { title: "Total Orders", value: "1,258", change: "+12.4%", period: "vs last 7 days", isPositive: true },
  { title: "Today's Orders", value: "86", change: "+8.2%", period: "vs yesterday", isPositive: true },
  { title: "Total Customers", value: "2,354", change: "+14.5%", period: "vs last 7 days", isPositive: true },
  { title: "Total Products", value: "842", change: "+5.7%", period: "vs last 7 days", isPositive: true },
  { title: "Out of Stock", value: "23", change: "+2", period: "vs yesterday", isPositive: false },
];

// ─── REVENUE & SALES CHARTS DATA ─────────────────────────────────────────────
export const REVENUE_CHART_DATA = [
  { date: "01 May", revenue: 280000, orders: 42 },
  { date: "06 May", revenue: 420000, orders: 68 },
  { date: "11 May", revenue: 390000, orders: 54 },
  { date: "16 May", revenue: 580000, orders: 89 },
  { date: "21 May", revenue: 458750, orders: 86 },
  { date: "26 May", revenue: 620000, orders: 110 },
  { date: "31 May", revenue: 710000, orders: 125 },
];

export const ORDER_STATUS_DONUT = [
  { name: "Delivered", value: 685, percentage: "54.5%", color: "#16A34A" },
  { name: "Processing", value: 320, percentage: "25.4%", color: "#F59E0B" },
  { name: "Pending", value: 158, percentage: "12.6%", color: "#2563EB" },
  { name: "Cancelled", value: 95, percentage: "7.5%", color: "#DC2626" },
];

export const CHANNEL_SALES_DONUT = [
  { name: "Website", value: 1645300, percentage: "66.1%", color: "#5C061D" },
  { name: "WhatsApp", value: 428700, percentage: "17.2%", color: "#16A34A" },
  { name: "Instagram", value: 235600, percentage: "9.5%", color: "#E1306C" },
  { name: "Facebook", value: 128900, percentage: "5.2%", color: "#1877F2" },
  { name: "Others", value: 49060, percentage: "2.0%", color: "#6E5D57" },
];

// ─── MOCK PRODUCTS LIST ──────────────────────────────────────────────────────
export const ADMIN_PRODUCTS: AdminProduct[] = [
  {
    id: "prod-101",
    name: "Classic Gold Necklace",
    sku: "VYSH-NK-001",
    category: "Necklaces",
    collection: "New Arrivals",
    price: 45500,
    salePrice: 45500,
    stock: 25,
    status: "In Stock",
    tags: ["Featured"],
    image: "/category-cards/necklaces.png",
    lastUpdated: "06 Aug, 2026 10:30 AM",
  },
  {
    id: "prod-102",
    name: "Peacock Design Earrings",
    sku: "VYSH-ER-002",
    category: "Earrings",
    collection: "Festive Collection",
    price: 28900,
    salePrice: 28900,
    stock: 8,
    status: "Low Stock",
    tags: ["New Arrival"],
    image: "/category-cards/earrings.png",
    lastUpdated: "06 Aug, 2026 09:15 AM",
  },
  {
    id: "prod-103",
    name: "Traditional Gold Bangle",
    sku: "VYSH-BG-003",
    category: "Bangles",
    collection: "Gold Collection",
    price: 62000,
    salePrice: 62000,
    stock: 0,
    status: "Out of Stock",
    tags: [],
    image: "/category-cards/bangles.png",
    lastUpdated: "05 Aug, 2026 06:20 PM",
  },
  {
    id: "prod-104",
    name: "Diamond Solitaire Ring",
    sku: "VYSH-RG-004",
    category: "Rings",
    collection: "Diamond Collection",
    price: 38500,
    salePrice: 38500,
    stock: 15,
    status: "In Stock",
    tags: ["Bestseller"],
    image: "/category-cards/rings.png",
    lastUpdated: "05 Aug, 2026 04:30 PM",
  },
  {
    id: "prod-105",
    name: "Gold Mangalsutra",
    sku: "VYSH-MG-005",
    category: "Mangalsutra",
    collection: "Wedding Collection",
    price: 32800,
    salePrice: 32800,
    stock: 12,
    status: "Low Stock",
    tags: ["Featured"],
    image: "/category-cards/mangalsutra.png",
    lastUpdated: "05 Aug, 2026 02:10 PM",
  },
  {
    id: "prod-106",
    name: "Floral Pendant Set",
    sku: "VYSH-PD-006",
    category: "Pendants",
    collection: "Daily Wear",
    price: 24500,
    salePrice: 24500,
    stock: 30,
    status: "In Stock",
    tags: [],
    image: "/category-cards/pendent.png",
    lastUpdated: "04 Aug, 2026 11:50 AM",
  },
  {
    id: "prod-107",
    name: "Gold Bracelet",
    sku: "VYSH-BR-007",
    category: "Bracelets",
    collection: "New Arrivals",
    price: 41200,
    salePrice: 41200,
    stock: 5,
    status: "Low Stock",
    tags: ["New Arrival"],
    image: "/category-cards/bracelets.png",
    lastUpdated: "04 Aug, 2026 10:05 AM",
  },
  {
    id: "prod-108",
    name: "Temple Jhumka Earrings",
    sku: "VYSH-ER-008",
    category: "Earrings",
    collection: "Temple Collection",
    price: 21900,
    salePrice: 21900,
    stock: 0,
    status: "Out of Stock",
    tags: [],
    image: "/category-cards/earrings.png",
    lastUpdated: "04 Aug, 2026 09:45 AM",
  },
];

// ─── MOCK ORDERS LIST ────────────────────────────────────────────────────────
export const ADMIN_ORDERS: AdminOrder[] = [
  {
    id: "#VYSH2508001",
    customer: "Neha Sharma",
    customerAvatar: "/category-cards/necklaces.png",
    email: "neha.sharma@example.com",
    phone: "9876543210",
    products: [
      { name: "Gold Floral Necklace", qty: 1, image: "/category-cards/necklaces.png" },
      { name: "Diamond Stud Earrings", qty: 2, image: "/category-cards/earrings.png" },
      { name: "Traditional Gold Bangle", qty: 3, image: "/category-cards/bangles.png" },
    ],
    amount: 45500,
    payment: "Razorpay",
    paymentStatus: "Paid",
    status: "Pending",
    date: "06 Aug, 2026 10:30 AM",
    trackingId: "BLRD-94821",
    totalItems: 6,
  },
  {
    id: "#VYSH2508002",
    customer: "Rahul Verma",
    customerAvatar: "/category-cards/earrings.png",
    email: "rahul.v@example.com",
    phone: "9123456780",
    products: [
      { name: "Diamond Stud Earrings", qty: 1, image: "/category-cards/earrings.png" },
      { name: "Elegant Gold Ring", qty: 1, image: "/category-cards/rings.png" },
    ],
    amount: 22800,
    payment: "UPI",
    paymentStatus: "Paid",
    status: "Processing",
    date: "06 Aug, 2026 09:15 AM",
    trackingId: "BLRD-94820",
    totalItems: 2,
  },
  {
    id: "#VYSH2508003",
    customer: "Priya Patel",
    customerAvatar: "/category-cards/rings.png",
    email: "priya.p@example.com",
    phone: "9988776655",
    products: [
      { name: "Elegant Gold Ring", qty: 2, image: "/category-cards/rings.png" },
      { name: "Divine Lakshmi Pendant", qty: 1, image: "/category-cards/pendent.png" },
    ],
    amount: 15200,
    payment: "COD",
    paymentStatus: "Unpaid",
    status: "Pending",
    date: "06 Aug, 2026 08:45 AM",
    trackingId: "BLRD-94819",
    totalItems: 3,
  },
  {
    id: "#VYSH2508004",
    customer: "Ankit Singh",
    customerAvatar: "/category-cards/pendent.png",
    email: "ankit.s@example.com",
    phone: "8877665544",
    products: [
      { name: "Divine Lakshmi Pendant", qty: 2, image: "/category-cards/pendent.png" },
      { name: "Gold Anklet", qty: 3, image: "/category-cards/anklets.png" },
    ],
    amount: 27600,
    payment: "Razorpay",
    paymentStatus: "Paid",
    status: "Shipped",
    date: "05 Aug, 2026 06:20 PM",
    trackingId: "BLRD-94818",
    totalItems: 5,
  },
  {
    id: "#VYSH2508005",
    customer: "Sneha Iyer",
    customerAvatar: "/category-cards/bangles.png",
    email: "sneha.i@example.com",
    phone: "7766554433",
    products: [
      { name: "Traditional Gold Bangles", qty: 2, image: "/category-cards/bangles.png" },
      { name: "Gold Floral Necklace", qty: 1, image: "/category-cards/necklaces.png" },
    ],
    amount: 36000,
    payment: "PhonePe",
    paymentStatus: "Paid",
    status: "Delivered",
    date: "05 Aug, 2026 04:30 PM",
    trackingId: "BLRD-94817",
    totalItems: 3,
  },
  {
    id: "#VYSH2508006",
    customer: "Vikram Mehta",
    customerAvatar: "/category-cards/mangalsutra.png",
    email: "vikram.m@example.com",
    phone: "9001122334",
    products: [
      { name: "Gold Floral Necklace", qty: 2, image: "/category-cards/necklaces.png" },
      { name: "Diamond Stud Earrings", qty: 2, image: "/category-cards/earrings.png" },
    ],
    amount: 51800,
    payment: "UPI",
    paymentStatus: "Paid",
    status: "Delivered",
    date: "05 Aug, 2026 02:10 PM",
    trackingId: "BLRD-94816",
    totalItems: 4,
  },
  {
    id: "#VYSH2508007",
    customer: "Kavya Reddy",
    customerAvatar: "/category-cards/bracelets.png",
    email: "kavya.r@example.com",
    phone: "9556677889",
    products: [
      { name: "Classic Gold Bracelet", qty: 2, image: "/category-cards/bracelets.png" },
    ],
    amount: 18900,
    payment: "COD",
    paymentStatus: "Unpaid",
    status: "Cancelled",
    date: "04 Aug, 2026 11:50 AM",
    trackingId: "BLRD-94815",
    totalItems: 2,
  },
  {
    id: "#VYSH2508008",
    customer: "Arjun Nair",
    customerAvatar: "/category-cards/anklets.png",
    email: "arjun.n@example.com",
    phone: "9344556677",
    products: [
      { name: "Gold Floral Necklace", qty: 1, image: "/category-cards/necklaces.png" },
      { name: "Traditional Gold Bangles", qty: 2, image: "/category-cards/bangles.png" },
    ],
    amount: 31200,
    payment: "Razorpay",
    paymentStatus: "Paid",
    status: "Processing",
    date: "04 Aug, 2026 10:05 AM",
    trackingId: "BLRD-94814",
    totalItems: 3,
  },
];

// ─── MOCK CATEGORIES LIST ────────────────────────────────────────────────────
export const ADMIN_CATEGORIES: AdminCategory[] = [
  { id: "cat-1", name: "Necklaces", slug: "necklaces", description: "Elegant necklaces for every occasion and style.", productsCount: 128, displayOrder: 1, status: "Active", image: "/category-cards/necklaces.png" },
  { id: "cat-2", name: "Earrings", slug: "earrings", description: "Stunning earrings to enhance your beauty.", productsCount: 156, displayOrder: 2, status: "Active", image: "/category-cards/earrings.png" },
  { id: "cat-3", name: "Rings", slug: "rings", description: "Beautiful rings crafted with perfection.", productsCount: 98, displayOrder: 3, status: "Active", image: "/category-cards/rings.png" },
  { id: "cat-4", name: "Bangles", slug: "bangles", description: "Traditional and modern bangle collections.", productsCount: 87, displayOrder: 4, status: "Active", image: "/category-cards/bangles.png" },
  { id: "cat-5", name: "Pendants", slug: "pendants", description: "Exquisite pendants for a graceful look.", productsCount: 64, displayOrder: 5, status: "Active", image: "/category-cards/pendent.png" },
  { id: "cat-6", name: "Mangalsutra", slug: "mangalsutra", description: "Sacred mangalsutra designs and collections.", productsCount: 43, displayOrder: 6, status: "Active", image: "/category-cards/mangalsutra.png" },
  { id: "cat-7", name: "Bracelets", slug: "bracelets", description: "Stylish bracelets for men and women.", productsCount: 52, displayOrder: 7, status: "Inactive", image: "/category-cards/bracelets.png" },
  { id: "cat-8", name: "Anklets", slug: "anklets", description: "Traditional anklets for a charming look.", productsCount: 28, displayOrder: 8, status: "Active", image: "/category-cards/anklets.png" },
];

export interface AdminCollection {
  id: string;
  name: string;
  slug: string;
  description?: string;
  productsCount: number;
  createdDate?: string;
  status: "Active" | "Inactive";
  bannerImage: string;
}

// ─── MOCK COLLECTIONS LIST ───────────────────────────────────────────────────
export const ADMIN_COLLECTIONS: AdminCollection[] = [
  { id: "col-1", name: "New Arrivals", slug: "new-arrivals", description: "Explore our latest trending designs.", productsCount: 128, createdDate: "21 May, 2025", status: "Active", bannerImage: "/category-cards/new-arrivals.png" },
  { id: "col-2", name: "Wedding Collection", slug: "wedding-collection", description: "Elegant designs for your special day.", productsCount: 156, createdDate: "20 May, 2025", status: "Active", bannerImage: "/hero-page-banners/customized-banner.png" },
  { id: "col-3", name: "Daily Wear", slug: "daily-wear", description: "Minimal and stylish everyday jewellery.", productsCount: 89, createdDate: "19 May, 2025", status: "Active", bannerImage: "/category-cards/charm-duo.png" },
  { id: "col-4", name: "Festive Collection", slug: "festive-collection", description: "Perfect for festivals and celebrations.", productsCount: 87, createdDate: "18 May, 2025", status: "Active", bannerImage: "/hero-page-banners/toering-banner.png" },
  { id: "col-5", name: "Gold Collection", slug: "gold-collection", description: "Pure gold jewellery collection.", productsCount: 64, createdDate: "17 May, 2025", status: "Active", bannerImage: "/category-cards/necklaces.png" },
  { id: "col-6", name: "Diamond Collection", slug: "diamond-collection", description: "Sparkling diamonds for every occasion.", productsCount: 72, createdDate: "16 May, 2025", status: "Inactive", bannerImage: "/category-cards/rings.png" },
  { id: "col-7", name: "Antique Collection", slug: "antique-collection", description: "Vintage and antique jewellery designs.", productsCount: 45, createdDate: "15 May, 2025", status: "Inactive", bannerImage: "/category-cards/bangles.png" },
  { id: "col-8", name: "Pendants Collection", slug: "pendants-collection", description: "Beautiful pendant designs.", productsCount: 36, createdDate: "14 May, 2025", status: "Active", bannerImage: "/category-cards/pendent.png" },
];

// ─── MOCK OFFERS & COUPONS LIST ──────────────────────────────────────────────
export const ADMIN_OFFERS: AdminOffer[] = [
  {
    id: "off-1",
    name: "Flat 20% Off on Gold Jewellery",
    subtitle: "Sitewide offer on gold jewellery",
    code: "GOLD20",
    type: "Percentage",
    discount: "20% OFF",
    discountSubtext: "Max. ₹50,000",
    usageCount: 482,
    maxUsage: 1000,
    startDate: "01 Aug, 2026",
    endDate: "10 Aug, 2026",
    status: "Active",
    badgeBg: "bg-[#24040E] text-amber-300",
    badgeText: "FLAT 20% OFF",
  },
  {
    id: "off-2",
    name: "10% Off on Diamond Jewellery",
    subtitle: "Exclusive offer on diamond items",
    code: "DIAMOND10",
    type: "Percentage",
    discount: "10% OFF",
    discountSubtext: "Max. ₹20,000",
    usageCount: 256,
    maxUsage: 500,
    startDate: "05 Aug, 2026",
    endDate: "15 Aug, 2026",
    status: "Active",
    badgeBg: "bg-[#FFF7ED] text-amber-800",
    badgeText: "10% OFF DIAMOND",
  },
  {
    id: "off-3",
    name: "₹1000 Off on Orders Above ₹25,000",
    subtitle: "Minimum purchase of ₹25,000",
    code: "SAVE1000",
    type: "Fixed",
    discount: "₹1,000 OFF",
    discountSubtext: "Min. order ₹25,000",
    usageCount: 310,
    maxUsage: 1000,
    startDate: "01 Aug, 2026",
    endDate: "31 Aug, 2026",
    status: "Active",
    badgeBg: "bg-[#24040E] text-rose-300",
    badgeText: "₹1000 OFF ABOVE ₹25,000",
  },
  {
    id: "off-4",
    name: "Free Shipping on All Orders",
    subtitle: "No minimum order value",
    code: "FREESHIP",
    type: "Shipping",
    discount: "Free Shipping",
    discountSubtext: "All Orders",
    usageCount: 1462,
    maxUsage: "∞",
    startDate: "01 Aug, 2026",
    endDate: "31 Aug, 2026",
    status: "Active",
    badgeBg: "bg-[#FEF3C7] text-amber-900",
    badgeText: "FREE SHIPPING",
  },
  {
    id: "off-5",
    name: "Festive Sale – Up to 25% Off",
    subtitle: "Upto 25% off on selected items",
    code: "FEST25",
    type: "Percentage",
    discount: "Upto 25% OFF",
    discountSubtext: "Max. ₹75,000",
    usageCount: 0,
    maxUsage: 500,
    startDate: "15 Aug, 2026",
    endDate: "25 Aug, 2026",
    status: "Scheduled",
    badgeBg: "bg-[#24040E] text-[#D4AF37]",
    badgeText: "FESTIVE SALE",
  },
  {
    id: "off-6",
    name: "Summer Special – 15% Off",
    subtitle: "Sitewide summer discount",
    code: "SUMMER15",
    type: "Percentage",
    discount: "15% OFF",
    discountSubtext: "Max. ₹30,000",
    usageCount: 532,
    maxUsage: 800,
    startDate: "01 Jul, 2026",
    endDate: "31 Jul, 2026",
    status: "Expired",
    badgeBg: "bg-[#FDF2F4] text-[#A3183F]",
    badgeText: "SUMMER SALE",
  },
];

// ─── MOCK REVIEWS LIST ───────────────────────────────────────────────────────
export const ADMIN_REVIEWS: AdminReview[] = [
  {
    id: "rev-1",
    title: "Beautiful Design and Quality",
    comment: "The necklace is absolutely stunning. The design is elegant and perfect for special...",
    rating: 5,
    productName: "Peacock Design Necklace",
    productPrice: 45500,
    productImage: "/category-cards/necklaces.png",
    customerName: "Neha Sharma",
    customerPhone: "9876543210",
    customerInitials: "NS",
    verifiedPurchase: true,
    date: "06 Aug, 2026 10:30 AM",
    status: "Published",
  },
  {
    id: "rev-2",
    title: "Very Happy with the Earrings",
    comment: "Lightweight and classy. Received so many compliments when I wore these earrings.",
    rating: 5,
    productName: "Floral Gold Earrings",
    productPrice: 28900,
    productImage: "/category-cards/earrings.png",
    customerName: "Rahul Verma",
    customerPhone: "9123456780",
    customerInitials: "RV",
    verifiedPurchase: true,
    date: "06 Aug, 2026 09:15 AM",
    status: "Pending",
  },
  {
    id: "rev-3",
    title: "Amazing Finish!",
    comment: "The finishing and detailing is top-notch. Worth the price and looks premium.",
    rating: 4,
    productName: "Traditional Gold Bangle",
    productPrice: 62000,
    productImage: "/category-cards/bangles.png",
    customerName: "Priya Patel",
    customerPhone: "9988776655",
    customerInitials: "PP",
    verifiedPurchase: true,
    date: "05 Aug, 2026 06:20 PM",
    status: "Published",
  },
  {
    id: "rev-4",
    title: "Could be Better",
    comment: "The design is good but the size was a bit small for me. Overall okay.",
    rating: 3,
    productName: "Gold Bracelet",
    productPrice: 41200,
    productImage: "/category-cards/bracelets.png",
    customerName: "Ankit Singh",
    customerPhone: "8877665544",
    customerInitials: "AS",
    verifiedPurchase: true,
    date: "05 Aug, 2026 04:30 PM",
    status: "Rejected",
  },
  {
    id: "rev-5",
    title: "Perfect for Daily Wear",
    comment: "Simple yet elegant. I wear this pendant every day. Highly recommend!",
    rating: 5,
    productName: "Floral Pendant Set",
    productPrice: 24500,
    productImage: "/category-cards/pendent.png",
    customerName: "Sneha Iyer",
    customerPhone: "7766554433",
    customerInitials: "SI",
    verifiedPurchase: true,
    date: "05 Aug, 2026 02:10 PM",
    status: "Published",
  },
  {
    id: "rev-6",
    title: "Excellent Packaging",
    comment: "Loved the product and the packaging was very premium.",
    rating: 5,
    productName: "Diamond Solitaire Ring",
    productPrice: 38500,
    productImage: "/category-cards/rings.png",
    customerName: "Vikram Mehta",
    customerPhone: "9001122334",
    customerInitials: "VM",
    verifiedPurchase: true,
    date: "04 Aug, 2026 11:50 AM",
    status: "Pending",
  },
  {
    id: "rev-7",
    title: "Not as Expected",
    comment: "The color was not what I expected. Looked different from the pictures.",
    rating: 2,
    productName: "Gold Mangalsutra Pendant",
    productPrice: 32800,
    productImage: "/category-cards/mangalsutra.png",
    customerName: "Kavya Reddy",
    customerPhone: "9556677889",
    customerInitials: "KR",
    verifiedPurchase: true,
    date: "04 Aug, 2026 10:05 AM",
    status: "Rejected",
  },
];

// ─── MOCK CUSTOMERS LIST ─────────────────────────────────────────────────────
export const ADMIN_CUSTOMERS: AdminCustomer[] = [
  {
    id: "cust-1",
    name: "Neha Sharma",
    avatar: "/category-cards/necklaces.png",
    email: "neha.sharma@gmail.com",
    phone: "9876543210",
    totalOrders: 8,
    totalSpent: 78450,
    valueTier: "High Value",
    lastOrderDate: "06 Aug, 2026 10:30 AM",
    status: "Active",
    group: "VIP",
    location: "Mumbai, MH",
    joinDate: "12 Jan, 2024",
  },
  {
    id: "cust-2",
    name: "Rahul Verma",
    avatar: "/category-cards/earrings.png",
    email: "rahul.verma@gmail.com",
    phone: "9123456780",
    totalOrders: 5,
    totalSpent: 42800,
    valueTier: "High Value",
    lastOrderDate: "06 Aug, 2026 09:15 AM",
    status: "Active",
    group: "Regular",
    location: "Bengaluru, KA",
    joinDate: "05 Mar, 2024",
  },
  {
    id: "cust-3",
    name: "Priya Patel",
    avatar: "/category-cards/rings.png",
    email: "priya.patel@gmail.com",
    phone: "9988776655",
    totalOrders: 3,
    totalSpent: 21600,
    valueTier: "Medium Value",
    lastOrderDate: "05 Aug, 2026 06:20 PM",
    status: "Active",
    group: "Regular",
    location: "Ahmedabad, GJ",
    joinDate: "20 Nov, 2023",
  },
  {
    id: "cust-4",
    name: "Ankit Singh",
    avatar: "/category-cards/pendent.png",
    email: "ankit.singh@gmail.com",
    phone: "8877665544",
    totalOrders: 6,
    totalSpent: 56300,
    valueTier: "High Value",
    lastOrderDate: "05 Aug, 2026 04:30 PM",
    status: "Active",
    group: "VIP",
    location: "Delhi, DL",
    joinDate: "10 Feb, 2024",
  },
  {
    id: "cust-5",
    name: "Sneha Iyer",
    avatar: "/category-cards/bangles.png",
    email: "sneha.iyer@gmail.com",
    phone: "7766554433",
    totalOrders: 2,
    totalSpent: 15200,
    valueTier: "Medium Value",
    lastOrderDate: "05 Aug, 2026 02:10 PM",
    status: "Inactive",
    group: "Regular",
    location: "Chennai, TN",
    joinDate: "18 Jun, 2024",
  },
  {
    id: "cust-6",
    name: "Vikram Mehta",
    avatar: "/category-cards/mangalsutra.png",
    email: "vikram.mehta@gmail.com",
    phone: "9001122334",
    totalOrders: 7,
    totalSpent: 65900,
    valueTier: "High Value",
    lastOrderDate: "04 Aug, 2026 11:50 AM",
    status: "Active",
    group: "VIP",
    location: "Hyderabad, TS",
    joinDate: "01 Apr, 2024",
  },
  {
    id: "cust-7",
    name: "Kavya Reddy",
    avatar: "/category-cards/bracelets.png",
    email: "kavya.reddy@gmail.com",
    phone: "9556677889",
    totalOrders: 1,
    totalSpent: 9800,
    valueTier: "Low Value",
    lastOrderDate: "04 Aug, 2026 10:05 AM",
    status: "Active",
    group: "New",
    location: "Kolkata, WB",
    joinDate: "04 Aug, 2026",
  },
  {
    id: "cust-8",
    name: "Arjun Nair",
    avatar: "/category-cards/anklets.png",
    email: "arjun.nair@gmail.com",
    phone: "9344556677",
    totalOrders: 4,
    totalSpent: 28700,
    valueTier: "Medium Value",
    lastOrderDate: "03 Aug, 2026 05:40 PM",
    status: "Inactive",
    group: "Regular",
    location: "Kochi, KL",
    joinDate: "14 Dec, 2023",
  },
];

// ─── MOCK BANNERS LIST ───────────────────────────────────────────────────────
export const ADMIN_BANNERS: AdminBanner[] = [
  { id: "ban-1", title: "Timeless Elegance", subtitle: "Crafted for You", location: "Home - Hero Slider", device: "both", status: "Active", priority: 1, dateAdded: "06 Aug, 2026 10:30 AM", image: "/hero-page-banners/rakhi-banner.png" },
  { id: "ban-2", title: "Shine Bright", subtitle: "This Festive Season", location: "Home - Slider 2", device: "both", status: "Active", priority: 2, dateAdded: "06 Aug, 2026 09:15 AM", image: "/hero-page-banners/pearl-collection.png" },
  { id: "ban-3", title: "New Arrivals", subtitle: "Modern Designs", location: "Home - Category Banner", device: "desktop", status: "Active", priority: 3, dateAdded: "05 Aug, 2026 06:20 PM", image: "/hero-page-banners/just-dropped-banner.png" },
  { id: "ban-4", title: "Wedding Collection", subtitle: "Made for Forever", location: "Collection Page Banner", device: "both", status: "Inactive", priority: 1, dateAdded: "05 Aug, 2026 04:30 PM", image: "/hero-page-banners/customized-banner.png" },
  { id: "ban-5", title: "Flat 20% Off", subtitle: "On Gold Jewelry", location: "Offer Banner", device: "both", status: "Active", priority: 1, dateAdded: "04 Aug, 2026 11:50 AM", image: "/hero-page-banners/toering-banner.png" },
  { id: "ban-6", title: "Classic Beauty", subtitle: "Never Fades", location: "Footer Banner", device: "mobile", status: "Inactive", priority: 1, dateAdded: "04 Aug, 2026 10:05 AM", image: "/hero-page-banners/mobilepearl-collection.png" },
];
