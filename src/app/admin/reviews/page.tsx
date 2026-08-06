import React from "react";
import { ReviewsClient } from "./ReviewsClient";

export const metadata = {
  title: "Reviews | Vysh Jewellery Admin",
  description: "Moderate ratings and customer reviews.",
};

export default function AdminReviewsPage() {
  return <ReviewsClient />;
}
