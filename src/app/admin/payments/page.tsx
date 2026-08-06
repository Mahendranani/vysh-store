import React from "react";
import { PaymentsClient } from "./PaymentsClient";

export const metadata = {
  title: "Payments | Vysh Jewellery Admin",
  description: "Track payment gateways and Razorpay settlements.",
};

export default function AdminPaymentsPage() {
  return <PaymentsClient />;
}
