"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/useCartStore";
import {
  ShieldCheck,
  CheckCircle2,
  Truck,
  CreditCard,
  MapPin,
  User,
  Phone,
  Mail,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  Lock,
  ChevronLeft,
  Award,
} from "lucide-react";
import { toast } from "sonner";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { VyshLogo } from "@/components/common/VyshLogo";

const INDIAN_STATES = [
  "Select State",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

export function CheckoutClient() {
  const router = useRouter();
  const { items, getSubtotal, getDiscountAmount, getTotal, clearCart } =
    useCartStore();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    landmark: "",
    city: "",
    state: "Select State",
    pincode: "",
    paymentMethod: "cod", // 'cod' or 'online'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderId, setOrderId] = useState("");

  const subtotal = getSubtotal();
  const discount = getDiscountAmount();
  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 99;
  const total = getTotal();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      toast.error("Please enter your Full Name");
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      toast.error("Please enter a valid 10-digit Mobile Number");
      return;
    }
    if (!formData.email.trim()) {
      toast.error("Please enter a valid Email Address");
      return;
    }
    if (!formData.address.trim()) {
      toast.error("Please enter your Delivery Address");
      return;
    }
    if (!formData.city.trim()) {
      toast.error("Please enter your City / Area");
      return;
    }
    if (formData.state === "Select State") {
      toast.error("Please select your State");
      return;
    }
    if (!formData.pincode.trim() || formData.pincode.length < 6) {
      toast.error("Please enter a valid 6-digit Pincode");
      return;
    }

    const newOrderId = `VYSH-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(newOrderId);
    setIsSubmitted(true);

    toast.success("Booking Confirmed Successfully!", {
      description: `Order ID: ${newOrderId} • Delivering to ${formData.city}`,
      icon: "🎉",
    });
  };

  const handleFinish = () => {
    clearCart();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] selection:bg-[#5C061D] selection:text-[#C9A227]">
      <AnnouncementBar />

      {/* Top Header */}
      <header className="bg-white border-b border-[#E8D8D3] py-4 px-4 sm:px-8 sticky top-0 z-30 shadow-xs">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <VyshLogo size="sm" />
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#5C061D] hover:text-[#7A0A28] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Store</span>
          </Link>
        </div>
      </header>

      {/* Main Page Container */}
      <main className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Main Card Wrapper */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#E8D8D3] shadow-luxury overflow-hidden">
          
          {/* Header Banner (Matches Reference Image) */}
          <div className="bg-gradient-to-r from-[#4A0417] via-[#5C061D] to-[#3D0312] text-white p-5 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#7A0A28]">
            <div className="flex items-start sm:items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#C9A227]/20 border border-[#C9A227]/40 flex items-center justify-center shrink-0">
                <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-[#C9A227]" />
              </div>
              <div>
                <h1 className="text-xl sm:text-3xl font-serif font-bold text-[#C9A227] tracking-wide">
                  Shipping & Booking Address
                </h1>
                <p className="text-xs sm:text-sm text-white/80 mt-0.5 font-sans">
                  Please enter your delivery details to complete your order.
                </p>
              </div>
            </div>

            {/* Secure Checkout Badge */}
            <div className="flex items-center gap-2 bg-white/10 px-3.5 py-2 rounded-xl border border-white/20 text-right self-stretch sm:self-auto justify-center sm:justify-end">
              <ShieldCheck className="w-5 h-5 text-[#C9A227] shrink-0" />
              <div className="text-left">
                <span className="text-xs font-bold text-[#C9A227] block leading-tight">
                  Secure Checkout
                </span>
                <span className="text-[10px] text-white/80 block leading-tight">
                  100% Safe & Encrypted
                </span>
              </div>
            </div>
          </div>

          {/* Form / Summary Content Body */}
          <div className="p-4 sm:p-8">
            {isSubmitted ? (
              /* ORDER SUCCESS STATE */
              <div className="text-center py-10 space-y-6 max-w-lg mx-auto">
                <div className="w-20 h-20 bg-[#5C061D]/10 rounded-full flex items-center justify-center mx-auto border-2 border-[#5C061D]/20">
                  <CheckCircle2 className="w-12 h-12 text-[#5C061D]" />
                </div>

                <div>
                  <span className="inline-block px-4 py-1.5 bg-[#5C061D]/10 text-[#5C061D] text-xs font-mono font-bold rounded-full border border-[#5C061D]/20 mb-3">
                    Order ID: {orderId}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1D1D]">
                    Booking Confirmed! 🎉
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6E5D57] mt-2 leading-relaxed">
                    Thank you for shopping with Vysh Pure 925 Silver. We have dispatched your order details to your registered email and mobile number.
                  </p>
                </div>

                {/* Summary Card */}
                <div className="bg-[#FFF9F8] rounded-2xl border border-[#F0E2DE] p-5 text-left space-y-3 text-xs">
                  <div className="flex items-center gap-2 pb-3 border-b border-[#F0E2DE] font-bold text-[#5C061D]">
                    <Truck className="w-4 h-4 text-[#C9A227]" />
                    <span>Estimated Arrival: 3 to 5 Business Days</span>
                  </div>

                  <div className="space-y-1.5 text-[#1D1D1D]">
                    <p className="font-semibold text-sm">{formData.fullName}</p>
                    <p className="text-[#6E5D57]">{formData.phone} • {formData.email}</p>
                    <p className="text-[#6E5D57]">
                      {formData.address}, {formData.landmark ? `${formData.landmark}, ` : ""}{formData.city}, {formData.state} - {formData.pincode}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F0E2DE] flex justify-between font-bold text-[#5C061D] text-sm">
                    <span>Payment Option:</span>
                    <span className="uppercase text-xs font-bold px-2.5 py-0.5 bg-[#5C061D]/10 rounded-full text-[#5C061D]">
                      {formData.paymentMethod === "cod" ? "Cash on Delivery" : "Online Payment"}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleFinish}
                  className="px-8 py-3.5 bg-[#5C061D] text-white text-xs font-bold rounded-xl hover:bg-[#7A0A28] shadow-md transition-colors w-full sm:w-auto cursor-pointer"
                >
                  Return to Home Page
                </button>
              </div>
            ) : items.length === 0 ? (
              /* EMPTY CART WARNING */
              <div className="text-center py-16 space-y-4 max-w-md mx-auto">
                <ShoppingBag className="w-16 h-16 text-[#C9A227] mx-auto opacity-50" />
                <h2 className="text-2xl font-serif font-bold text-[#5C061D]">
                  Your Cart is Empty
                </h2>
                <p className="text-xs text-[#6E5D57]">
                  Please add items to your cart before proceeding to checkout.
                </p>
                <Link
                  href="/"
                  className="inline-block px-6 py-3 bg-[#5C061D] text-white text-xs font-bold rounded-xl hover:bg-[#7A0A28]"
                >
                  Explore Collection
                </Link>
              </div>
            ) : (
              /* DUAL COLUMN DESKTOP & SINGLE COLUMN MOBILE LAYOUT */
              <form onSubmit={handleSubmitBooking}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                  
                  {/* LEFT COLUMN: Order Summary & Trust Card */}
                  <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
                    
                    {/* Order Summary Card */}
                    <div className="bg-[#FFF9F8] rounded-2xl border border-[#F0E2DE] p-4 sm:p-5 space-y-4">
                      <div className="flex items-center justify-between border-b border-[#F0E2DE] pb-3">
                        <span className="text-xs font-serif font-bold text-[#5C061D] flex items-center gap-1.5 uppercase tracking-wider">
                          <Sparkles className="w-4 h-4 text-[#C9A227]" />
                          Order Summary ({items.length} {items.length === 1 ? "item" : "items"})
                        </span>
                        <span className="text-sm font-bold text-[#5C061D]">
                          Total: ₹{total.toLocaleString("en-IN")}
                        </span>
                      </div>

                      {/* Items List */}
                      <div className="space-y-3 max-h-[260px] overflow-y-auto pr-1">
                        {items.map((item) => (
                          <div
                            key={item.product.id}
                            className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-[#F0E2DE]"
                          >
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="w-14 h-14 object-cover rounded-lg border border-[#F0E2DE] shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-xs font-semibold text-[#1D1D1D] truncate">
                                {item.product.name}
                              </h4>
                              <p className="text-[11px] text-[#6E5D57] mt-0.5">
                                Qty: {item.quantity} • ₹{item.product.price.toLocaleString("en-IN")}
                              </p>
                              {item.customName && (
                                <span className="text-[10px] text-[#5C061D] font-bold bg-[#FFF9F8] px-1.5 py-0.5 rounded border border-[#E8D8D3] inline-block mt-1">
                                  Custom: {item.customName}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Calculations breakdown */}
                      <div className="border-t border-[#F0E2DE] pt-3 space-y-1.5 text-xs text-[#6E5D57]">
                        <div className="flex justify-between">
                          <span>Subtotal</span>
                          <span className="font-semibold text-[#1D1D1D]">₹{subtotal.toLocaleString("en-IN")}</span>
                        </div>
                        {discount > 0 && (
                          <div className="flex justify-between text-green-700 font-semibold">
                            <span>Discount</span>
                            <span>-₹{discount.toLocaleString("en-IN")}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span>Express Shipping</span>
                          <span className="font-semibold text-green-700">
                            {shipping === 0 ? "FREE" : `₹${shipping}`}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm font-bold text-[#5C061D] pt-2 border-t border-[#F0E2DE]">
                          <span>Grand Total</span>
                          <span className="text-base text-[#5C061D]">₹{total.toLocaleString("en-IN")}</span>
                        </div>
                      </div>
                    </div>

                    {/* Trust & Safety Card (Matches Mockup Left Card) */}
                    <div className="bg-[#FFF9F8]/60 rounded-2xl border border-[#F0E2DE] p-4 sm:p-5 space-y-3.5 text-xs text-[#6E5D57]">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-[#5C061D]/10 rounded-xl text-[#5C061D] shrink-0">
                          <ShieldCheck className="w-4 h-4 text-[#C9A227]" />
                        </div>
                        <div>
                          <strong className="text-[#1D1D1D] block">Secure & Safe</strong>
                          <span>Your data is protected with 256-bit encryption.</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-[#5C061D]/10 rounded-xl text-[#5C061D] shrink-0">
                          <Truck className="w-4 h-4 text-[#C9A227]" />
                        </div>
                        <div>
                          <strong className="text-[#1D1D1D] block">Fast & Reliable Delivery</strong>
                          <span>Quick doorstep delivery within 3-5 business days.</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-[#5C061D]/10 rounded-xl text-[#5C061D] shrink-0">
                          <Award className="w-4 h-4 text-[#C9A227]" />
                        </div>
                        <div>
                          <strong className="text-[#1D1D1D] block">100% Authentic</strong>
                          <span>Pure 925 Sterling Silver with BIS Hallmark Certificate.</span>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* RIGHT COLUMN: Contact Info, Shipping Address, Payment Option */}
                  <div className="lg:col-span-8 space-y-6">
                    
                    {/* 1. CONTACT INFORMATION */}
                    <div className="space-y-3">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#5C061D] flex items-center gap-1.5 font-serif">
                        <User className="w-4 h-4 text-[#C9A227]" />
                        1. CONTACT INFORMATION
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        <div>
                          <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                            Full Name <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <User className="w-4 h-4 text-[#888888] absolute left-3 top-3.5" />
                            <input
                              type="text"
                              name="fullName"
                              required
                              value={formData.fullName}
                              onChange={handleChange}
                              placeholder="e.g. Ramesh Kumar"
                              className="w-full pl-9 pr-3 py-2.5 sm:py-3 bg-white border border-[#E8D8D3] rounded-xl text-xs sm:text-sm text-[#1D1D1D] focus:outline-none focus:border-[#5C061D] focus:ring-1 focus:ring-[#5C061D]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                            Mobile Number <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <Phone className="w-4 h-4 text-[#888888] absolute left-3 top-3.5" />
                            <input
                              type="tel"
                              name="phone"
                              required
                              maxLength={10}
                              value={formData.phone}
                              onChange={handleChange}
                              placeholder="10-digit mobile number"
                              className="w-full pl-9 pr-3 py-2.5 sm:py-3 bg-white border border-[#E8D8D3] rounded-xl text-xs sm:text-sm text-[#1D1D1D] focus:outline-none focus:border-[#5C061D] focus:ring-1 focus:ring-[#5C061D]"
                            />
                          </div>
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                            Email Address <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <Mail className="w-4 h-4 text-[#888888] absolute left-3 top-3.5" />
                            <input
                              type="email"
                              name="email"
                              required
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="name@example.com"
                              className="w-full pl-9 pr-3 py-2.5 sm:py-3 bg-white border border-[#E8D8D3] rounded-xl text-xs sm:text-sm text-[#1D1D1D] focus:outline-none focus:border-[#5C061D] focus:ring-1 focus:ring-[#5C061D]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 2. DELIVERY ADDRESS */}
                    <div className="space-y-3 pt-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#5C061D] flex items-center gap-1.5 font-serif">
                        <MapPin className="w-4 h-4 text-[#C9A227]" />
                        2. DELIVERY ADDRESS
                      </h3>

                      <div className="space-y-3 sm:space-y-4">
                        <div>
                          <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                            Flat / House No. / Building / Street Address <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="address"
                            required
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="e.g. Flat 302, Royal Palms, Main Road"
                            className="w-full px-3 py-2.5 sm:py-3 bg-white border border-[#E8D8D3] rounded-xl text-xs sm:text-sm text-[#1D1D1D] focus:outline-none focus:border-[#5C061D] focus:ring-1 focus:ring-[#5C061D]"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                          <div>
                            <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                              Landmark (Optional)
                            </label>
                            <input
                              type="text"
                              name="landmark"
                              value={formData.landmark}
                              onChange={handleChange}
                              placeholder="e.g. Near Metro Station / Opp. City Park"
                              className="w-full px-3 py-2.5 sm:py-3 bg-white border border-[#E8D8D3] rounded-xl text-xs sm:text-sm text-[#1D1D1D] focus:outline-none focus:border-[#5C061D] focus:ring-1 focus:ring-[#5C061D]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                              City / Area <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              name="city"
                              required
                              value={formData.city}
                              onChange={handleChange}
                              placeholder="e.g. Bengaluru"
                              className="w-full px-3 py-2.5 sm:py-3 bg-white border border-[#E8D8D3] rounded-xl text-xs sm:text-sm text-[#1D1D1D] focus:outline-none focus:border-[#5C061D] focus:ring-1 focus:ring-[#5C061D]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                          <div>
                            <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                              State <span className="text-red-500">*</span>
                            </label>
                            <select
                              name="state"
                              required
                              value={formData.state}
                              onChange={handleChange}
                              className="w-full px-3 py-2.5 sm:py-3 bg-white border border-[#E8D8D3] rounded-xl text-xs sm:text-sm text-[#1D1D1D] focus:outline-none focus:border-[#5C061D] focus:ring-1 focus:ring-[#5C061D]"
                            >
                              {INDIAN_STATES.map((state) => (
                                <option key={state} value={state}>
                                  {state}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-[#1D1D1D] mb-1">
                              Pincode <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              name="pincode"
                              required
                              maxLength={6}
                              value={formData.pincode}
                              onChange={handleChange}
                              placeholder="e.g. 560001"
                              className="w-full px-3 py-2.5 sm:py-3 bg-white border border-[#E8D8D3] rounded-xl text-xs sm:text-sm text-[#1D1D1D] focus:outline-none focus:border-[#5C061D] focus:ring-1 focus:ring-[#5C061D]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 3. SELECT PAYMENT METHOD */}
                    <div className="space-y-3 pt-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#5C061D] flex items-center gap-1.5 font-serif">
                        <CreditCard className="w-4 h-4 text-[#C9A227]" />
                        3. SELECT PAYMENT METHOD
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        {/* COD */}
                        <label
                          className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                            formData.paymentMethod === "cod"
                              ? "bg-white border-[#5C061D] ring-2 ring-[#5C061D]/20 shadow-xs"
                              : "bg-white/60 border-[#E8D8D3] hover:border-[#5C061D]/40"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="paymentMethod"
                              value="cod"
                              checked={formData.paymentMethod === "cod"}
                              onChange={handleChange}
                              className="accent-[#5C061D] w-4 h-4"
                            />
                            <div>
                              <span className="text-xs font-bold text-[#1D1D1D] block">
                                Cash on Delivery (COD)
                              </span>
                              <span className="text-[10px] text-[#6E5D57]">
                                Pay cash upon delivery
                              </span>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold px-2.5 py-0.5 bg-green-100 text-green-800 rounded-full">
                            Popular
                          </span>
                        </label>

                        {/* Online Payment */}
                        <label
                          className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                            formData.paymentMethod === "online"
                              ? "bg-white border-[#5C061D] ring-2 ring-[#5C061D]/20 shadow-xs"
                              : "bg-white/60 border-[#E8D8D3] hover:border-[#5C061D]/40"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="paymentMethod"
                              value="online"
                              checked={formData.paymentMethod === "online"}
                              onChange={handleChange}
                              className="accent-[#5C061D] w-4 h-4"
                            />
                            <div>
                              <span className="text-xs font-bold text-[#1D1D1D] block">
                                Online Payment (UPI / Cards)
                              </span>
                              <span className="text-[10px] text-[#6E5D57]">
                                GPay, PhonePe, Paytm, Cards
                              </span>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold px-2.5 py-0.5 bg-[#C9A227]/20 text-[#5C061D] rounded-full">
                            Instant
                          </span>
                        </label>
                      </div>
                    </div>

                    {/* CONFIRM BOOKING BUTTON */}
                    <div className="pt-4 space-y-2">
                      <button
                        type="submit"
                        className="w-full py-4 bg-[#5C061D] text-white text-sm sm:text-base font-bold tracking-wide rounded-2xl hover:bg-[#7A0A28] transition-colors shadow-luxury flex items-center justify-center gap-2 border border-[#C9A227]/40 cursor-pointer"
                      >
                        <span>Confirm & Place Booking (₹{total.toLocaleString("en-IN")})</span>
                        <ArrowRight className="w-5 h-5 text-[#C9A227]" />
                      </button>

                      <p className="text-[11px] text-center text-[#6E5D57] flex items-center justify-center gap-1">
                        <Lock className="w-3.5 h-3.5 text-[#C9A227]" />
                        <span>100% Encrypted & Insured Delivery with 925 Hallmark Certificate</span>
                      </p>
                    </div>

                  </div>

                </div>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
