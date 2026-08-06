import React from "react";
import { OffersClient } from "./OffersClient";

export const metadata = {
  title: "Offers & Coupons | Vysh Jewellery Admin",
  description: "Configure discount codes and campaign offers.",
};

export default function AdminOffersPage() {
  return <OffersClient />;
}
