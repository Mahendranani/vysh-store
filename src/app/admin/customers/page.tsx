import React from "react";
import { CustomersClient } from "./CustomersClient";

export const metadata = {
  title: "Customers | Vysh Jewellery Admin",
  description: "View customer profiles, purchases, and royal tier accounts.",
};

export default function AdminCustomersPage() {
  return <CustomersClient />;
}
