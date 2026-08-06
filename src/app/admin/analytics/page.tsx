import React from "react";
import { AnalyticsClient } from "./AnalyticsClient";

export const metadata = {
  title: "Analytics | Vysh Jewellery Admin",
  description: "Comprehensive store sales, channel performance, and analytics charts.",
};

export default function AdminAnalyticsPage() {
  return <AnalyticsClient />;
}
