import { create } from "zustand";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "Super Admin" | "Admin" | "Editor";
  avatar: string;
}

interface AdminAuthStore {
  isAdminLoggedIn: boolean;
  adminUser: AdminUser | null;
  sidebarCollapsed: boolean;
  mobileSidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleMobileSidebar: () => void;
  setMobileSidebarOpen: (open: boolean) => void;
  loginAdmin: (email: string, pass: string) => boolean;
  logoutAdmin: () => void;
}

export const useAdminAuthStore = create<AdminAuthStore>((set) => ({
  isAdminLoggedIn: true, // Default to true for easy preview of admin panel
  adminUser: {
    id: "admin-1",
    name: "Admin",
    email: "admin@vysh.com",
    role: "Super Admin",
    avatar: "/category-cards/necklaces.png",
  },
  sidebarCollapsed: false,
  mobileSidebarOpen: false,

  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  toggleMobileSidebar: () => set((state) => ({ mobileSidebarOpen: !state.mobileSidebarOpen })),
  setMobileSidebarOpen: (open) => set({ mobileSidebarOpen: open }),

  loginAdmin: (email, pass) => {
    if (email && pass) {
      set({
        isAdminLoggedIn: true,
        adminUser: {
          id: "admin-1",
          name: "Admin",
          email: email || "admin@vysh.com",
          role: "Super Admin",
          avatar: "/category-cards/necklaces.png",
        },
      });
      return true;
    }
    return false;
  },

  logoutAdmin: () => {
    set({ isAdminLoggedIn: false, adminUser: null });
  },
}));
