import React from "react";
import { InventoryClient } from "./InventoryClient";

export const metadata = {
  title: "Inventory | Vysh Jewellery Admin",
  description: "Monitor stock quantities and vault inventory.",
};

export default function AdminInventoryPage() {
  return <InventoryClient />;
}
