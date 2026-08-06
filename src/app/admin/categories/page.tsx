import React from "react";
import { CategoriesClient } from "./CategoriesClient";

export const metadata = {
  title: "Categories | Vysh Jewellery Admin",
  description: "Organize jewellery categories and attributes.",
};

export default function AdminCategoriesPage() {
  return <CategoriesClient />;
}
