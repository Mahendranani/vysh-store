"use client";

import React, { useState } from "react";
import {
  Store,
  Settings as SettingsIcon,
  CreditCard,
  Truck,
  Percent,
  Bell,
  Mail,
  Users,
  ShieldCheck,
  Database,
  Code2,
  Save,
  Upload,
  HelpCircle,
  ChevronRight,
  ShieldAlert,
} from "lucide-react";
import { toast } from "sonner";

export function SettingsClient() {
  const [activeTab, setActiveTab] = useState("store-info");
  const [enableStore, setEnableStore] = useState(true);
  const [allowGuest, setAllowGuest] = useState(true);
  const [maintenance, setMaintenance] = useState(false);

  const [razorpayEnabled, setRazorpayEnabled] = useState(true);
  const [codEnabled, setCodEnabled] = useState(true);
  const [upiEnabled, setUpiEnabled] = useState(true);
  const [bankTransferEnabled, setBankTransferEnabled] = useState(false);
  const [emailNotifsEnabled, setEmailNotifsEnabled] = useState(true);

  const handleSave = () => {
    toast.success("Settings saved successfully!");
  };

  return (
    <div className="space-y-6">
      
      {/* ─── HEADER BAR (Matches setting page design.jpg) ───────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1D1D] tracking-wide">
            Settings
          </h1>
          <p className="text-xs text-[#6E5D57] mt-1 font-sans">
            Manage your store preferences and configurations.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 bg-[#5C061D] hover:bg-[#7A0A28] text-white font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
        >
          <Save className="w-4 h-4 text-white" />
          <span>Save Changes</span>
        </button>
      </div>

      {/* ─── MAIN SETTINGS CONTAINER (SIDEBAR TABS + CONTENT) ───────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT NAVIGATION TABS (3 Cols) */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex lg:flex-col overflow-x-auto custom-scrollbar p-1.5 lg:p-2 bg-white border border-[#E8D8D3] rounded-2xl gap-1 lg:space-y-0.5 shadow-2xs">
            {[
              { id: "store-info", label: "Store Information", icon: Store },
              { id: "general", label: "General Settings", icon: SettingsIcon },
              { id: "payment", label: "Payment Methods", icon: CreditCard },
              { id: "shipping", label: "Shipping Settings", icon: Truck },
              { id: "tax", label: "Tax Settings", icon: Percent },
              { id: "notifications", label: "Notifications", icon: Bell },
              { id: "email", label: "Email Settings", icon: Mail },
              { id: "users", label: "Users & Roles", icon: Users },
              { id: "security", label: "Security", icon: ShieldCheck },
              { id: "backup", label: "Backup & Restore", icon: Database },
              { id: "api", label: "API & Integrations", icon: Code2 },
            ].map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`shrink-0 lg:w-full flex items-center gap-2.5 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer text-left ${
                    isActive
                      ? "bg-[#FFF9F8] text-[#5C061D] border border-[#E8D8D3] shadow-2xs font-bold"
                      : "text-[#6E5D57] hover:text-[#1D1D1D] hover:bg-[#FAF8F6]"
                  }`}
                >
                  <IconComp className={`w-4 h-4 shrink-0 ${isActive ? "text-[#5C061D]" : "text-[#888888]"}`} />
                  <span className="whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Help & Support Card */}
          <div className="bg-[#FFF9F8] border border-[#E8D8D3] rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#5C061D]">
              <HelpCircle className="w-4 h-4" />
              <span>Need help?</span>
            </div>
            <p className="text-[11px] text-[#6E5D57]">
              Contact our support team for setup assistance.
            </p>
            <button
              onClick={() => toast.info("Support modal opened")}
              className="text-xs font-bold text-[#5C061D] hover:underline flex items-center gap-1 cursor-pointer pt-1"
            >
              <span>Contact Support</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* RIGHT MAIN CONTENT AREA (9 Cols) */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* CARD 1: STORE INFORMATION */}
          <div className="bg-white border border-[#E8D8D3] rounded-2xl p-5 shadow-2xs space-y-4">
            <div>
              <h3 className="text-base font-serif font-bold text-[#1D1D1D]">Store Information</h3>
              <p className="text-xs text-[#6E5D57]">Update your store details and contact information.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-2">
              <div className="md:col-span-8 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#1D1D1D]">Store Name</label>
                    <input
                      type="text"
                      defaultValue="Vysh Jewellery"
                      className="w-full px-3.5 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#1D1D1D]">Store Email</label>
                    <input
                      type="email"
                      defaultValue="support@vyshjewellery.com"
                      className="w-full px-3.5 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#1D1D1D]">Phone Number</label>
                    <input
                      type="text"
                      defaultValue="+91 98765 43210"
                      className="w-full px-3.5 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#1D1D1D]">Alternate Number</label>
                    <input
                      type="text"
                      defaultValue="+91 91234 56789"
                      className="w-full px-3.5 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#1D1D1D]">Store Address</label>
                  <textarea
                    rows={3}
                    defaultValue="Vysh Jewellery, 123, Diamond Street, MG Road, Bangalore, Karnataka - 560001, India"
                    className="w-full p-3.5 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none focus:border-[#5C061D]"
                  />
                </div>
              </div>

              {/* Store Logo Card */}
              <div className="md:col-span-4 flex flex-col items-center justify-center p-5 bg-[#FAF8F6] border border-[#E8D8D3] rounded-2xl text-center space-y-3">
                <span className="text-xs font-bold text-[#1D1D1D]">Store Logo</span>
                <div className="w-24 h-24 bg-[#1A030A] rounded-2xl flex flex-col items-center justify-center p-2 shadow-md border border-[#D4AF37]/30">
                  <span className="font-serif text-[#E5C158] font-bold text-xl tracking-widest">VYSH</span>
                  <span className="text-[8px] text-[#D4AF37] tracking-widest uppercase">Jewellery</span>
                </div>
                <button
                  onClick={() => toast.info("Logo upload opened")}
                  className="px-3.5 py-2 bg-white border border-[#E8D8D3] rounded-xl text-xs font-semibold text-[#1D1D1D] hover:bg-[#FFF9F8] flex items-center gap-1.5 shadow-2xs cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 text-[#5C061D]" />
                  <span>Upload New Logo</span>
                </button>
                <span className="text-[10px] text-[#888888]">PNG, JPG or SVG. Max size 2MB</span>
              </div>
            </div>
          </div>

          {/* ROW 2: 3 CONFIGURATION CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            
            {/* General Settings Card */}
            <div className="bg-white border border-[#E8D8D3] rounded-2xl p-5 shadow-2xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div>
                  <h4 className="font-serif font-bold text-[#1D1D1D] text-sm">General Settings</h4>
                  <p className="text-[11px] text-[#6E5D57]">Manage your store general preferences.</p>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-[#1D1D1D]">Currency</label>
                  <select className="w-full px-3 py-1.5 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] outline-none">
                    <option>Indian Rupee (₹)</option>
                    <option>US Dollar ($)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-[#1D1D1D]">Store Timezone</label>
                  <select className="w-full px-3 py-1.5 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] outline-none">
                    <option>Asia/Kolkata (GMT +05:30)</option>
                  </select>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-[#F0E2DE]">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#1D1D1D] block">Enable Store</span>
                      <span className="text-[10px] text-[#6E5D57]">Make store live for customers</span>
                    </div>
                    <button
                      onClick={() => setEnableStore(!enableStore)}
                      className={`w-9 h-5 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                        enableStore ? "bg-[#5C061D]" : "bg-gray-300"
                      }`}
                    >
                      <div className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${enableStore ? "translate-x-4" : ""}`} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#1D1D1D] block">Allow Guest Checkout</span>
                      <span className="text-[10px] text-[#6E5D57]">Allow orders without login</span>
                    </div>
                    <button
                      onClick={() => setAllowGuest(!allowGuest)}
                      className={`w-9 h-5 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                        allowGuest ? "bg-[#5C061D]" : "bg-gray-300"
                      }`}
                    >
                      <div className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${allowGuest ? "translate-x-4" : ""}`} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#1D1D1D] block">Maintenance Mode</span>
                      <span className="text-[10px] text-[#6E5D57]">Put store in maintenance</span>
                    </div>
                    <button
                      onClick={() => setMaintenance(!maintenance)}
                      className={`w-9 h-5 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                        maintenance ? "bg-[#5C061D]" : "bg-gray-300"
                      }`}
                    >
                      <div className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${maintenance ? "translate-x-4" : ""}`} />
                    </button>
                  </div>
                </div>
              </div>

              <button className="text-xs font-semibold text-[#5C061D] hover:underline flex items-center gap-1 pt-2 border-t border-[#F0E2DE] cursor-pointer">
                <span>Manage General Settings</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Payment Methods Card */}
            <div className="bg-white border border-[#E8D8D3] rounded-2xl p-5 shadow-2xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div>
                  <h4 className="font-serif font-bold text-[#1D1D1D] text-sm">Payment Methods</h4>
                  <p className="text-[11px] text-[#6E5D57]">Configure payment gateways for store.</p>
                </div>

                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#1D1D1D] block">Razorpay</span>
                      <span className="text-[10px] text-[#6E5D57]">Credit/Debit Cards, UPI, Wallets</span>
                    </div>
                    <button
                      onClick={() => setRazorpayEnabled(!razorpayEnabled)}
                      className={`w-9 h-5 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                        razorpayEnabled ? "bg-[#5C061D]" : "bg-gray-300"
                      }`}
                    >
                      <div className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${razorpayEnabled ? "translate-x-4" : ""}`} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#1D1D1D] block">Cash on Delivery</span>
                      <span className="text-[10px] text-[#6E5D57]">Pay when order is delivered</span>
                    </div>
                    <button
                      onClick={() => setCodEnabled(!codEnabled)}
                      className={`w-9 h-5 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                        codEnabled ? "bg-[#5C061D]" : "bg-gray-300"
                      }`}
                    >
                      <div className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${codEnabled ? "translate-x-4" : ""}`} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#1D1D1D] block">UPI Direct</span>
                      <span className="text-[10px] text-[#6E5D57]">Google Pay, PhonePe, Paytm</span>
                    </div>
                    <button
                      onClick={() => setUpiEnabled(!upiEnabled)}
                      className={`w-9 h-5 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                        upiEnabled ? "bg-[#5C061D]" : "bg-gray-300"
                      }`}
                    >
                      <div className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${upiEnabled ? "translate-x-4" : ""}`} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#1D1D1D] block">Bank Transfer</span>
                      <span className="text-[10px] text-[#6E5D57]">Direct bank transfer</span>
                    </div>
                    <button
                      onClick={() => setBankTransferEnabled(!bankTransferEnabled)}
                      className={`w-9 h-5 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                        bankTransferEnabled ? "bg-[#5C061D]" : "bg-gray-300"
                      }`}
                    >
                      <div className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${bankTransferEnabled ? "translate-x-4" : ""}`} />
                    </button>
                  </div>
                </div>
              </div>

              <button className="text-xs font-semibold text-[#5C061D] hover:underline flex items-center gap-1 pt-2 border-t border-[#F0E2DE] cursor-pointer">
                <span>Manage Payment Methods</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Email Settings Card */}
            <div className="bg-white border border-[#E8D8D3] rounded-2xl p-5 shadow-2xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div>
                  <h4 className="font-serif font-bold text-[#1D1D1D] text-sm">Email Settings</h4>
                  <p className="text-[11px] text-[#6E5D57]">Configure email preferences and SMTP.</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-[#1D1D1D]">From Name</label>
                    <input
                      type="text"
                      defaultValue="Vysh Jewellery"
                      className="w-full px-2.5 py-1.5 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-[#1D1D1D]">From Email</label>
                    <input
                      type="email"
                      defaultValue="noreply@vysh.com"
                      className="w-full px-2.5 py-1.5 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#1D1D1D]">SMTP Host</label>
                  <input
                    type="text"
                    defaultValue="smtp.hostinger.com"
                    className="w-full px-2.5 py-1.5 bg-white border border-[#E8D8D3] rounded-xl text-xs text-[#1D1D1D] focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div>
                    <span className="text-xs font-bold text-[#1D1D1D] block">Email Notifications</span>
                    <span className="text-[10px] text-[#6E5D57]">Receive email for orders</span>
                  </div>
                  <button
                    onClick={() => setEmailNotifsEnabled(!emailNotifsEnabled)}
                    className={`w-9 h-5 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                      emailNotifsEnabled ? "bg-[#5C061D]" : "bg-gray-300"
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 bg-white rounded-full transition-transform ${emailNotifsEnabled ? "translate-x-4" : ""}`} />
                  </button>
                </div>
              </div>

              <button className="text-xs font-semibold text-[#5C061D] hover:underline flex items-center gap-1 pt-2 border-t border-[#F0E2DE] cursor-pointer">
                <span>Manage Email Settings</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

          {/* ROW 3: SECURITY SETTINGS */}
          <div className="bg-white border border-[#E8D8D3] rounded-2xl p-5 shadow-2xs space-y-4">
            <div>
              <h3 className="text-base font-serif font-bold text-[#1D1D1D]">Security Settings</h3>
              <p className="text-xs text-[#6E5D57]">Manage your store security and access control.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center pt-1">
              <div className="p-3.5 bg-[#FFF9F8] border border-[#E8D8D3] rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#1D1D1D] block">Two-Factor Auth</span>
                  <span className="text-[10px] text-[#6E5D57]">Extra security layer</span>
                </div>
                <span className="px-2 py-0.5 bg-[#DCFCE7] text-[#15803D] text-[10px] font-bold rounded-full">
                  Enabled
                </span>
              </div>

              <div className="p-3.5 bg-[#FFF9F8] border border-[#E8D8D3] rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#1D1D1D] block">Login Session</span>
                  <span className="text-[10px] text-[#6E5D57]">Active sessions</span>
                </div>
                <button
                  onClick={() => toast.info("Viewing sessions")}
                  className="text-[10px] font-bold text-[#5C061D] hover:underline cursor-pointer"
                >
                  View Sessions →
                </button>
              </div>

              <div className="p-3.5 bg-[#FFF9F8] border border-[#E8D8D3] rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#1D1D1D] block">Change Password</span>
                  <span className="text-[10px] text-[#6E5D57]">Update regularly</span>
                </div>
                <button
                  onClick={() => toast.info("Change password modal")}
                  className="text-[10px] font-bold text-[#5C061D] hover:underline cursor-pointer"
                >
                  Change →
                </button>
              </div>

              <div className="p-3 bg-[#F0FDF4] border border-[#86EFAC]/40 rounded-xl flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-green-600 shrink-0" />
                <div>
                  <span className="text-xs font-bold text-green-700 block">Your store is secure</span>
                  <span className="text-[10px] text-green-600">All security up to date</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
