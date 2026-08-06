import React from "react";
import { BannersClient } from "./BannersClient";

export const metadata = {
  title: "Banners | Vysh Jewellery Admin",
  description: "Manage homepage hero and promo banners.",
};

export default function AdminBannersPage() {
  return <BannersClient />;
}
