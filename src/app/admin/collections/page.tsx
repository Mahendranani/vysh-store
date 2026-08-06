import React from "react";
import { CollectionsClient } from "./CollectionsClient";

export const metadata = {
  title: "Collections | Vysh Jewellery Admin",
  description: "Manage store collection banners and seasonal features.",
};

export default function AdminCollectionsPage() {
  return <CollectionsClient />;
}
