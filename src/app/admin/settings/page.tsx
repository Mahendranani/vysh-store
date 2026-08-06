import React from "react";
import { SettingsClient } from "./SettingsClient";

export const metadata = {
  title: "Settings | Vysh Jewellery Admin",
  description: "Configure store preferences, payments, and security.",
};

export default function AdminSettingsPage() {
  return <SettingsClient />;
}
