"use client";

import React, { useState, use } from "react";
import { notFound } from "next/navigation";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { QuickViewModal } from "@/components/product/QuickViewModal";
import { CollectionPage } from "@/components/collection/CollectionPage";
import { getCollectionBySlug } from "@/data/collections";
import { Product } from "@/data/products";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function CollectionSlugPage({ params }: PageProps) {
  const { slug } = use(params);
  const collection = getCollectionBySlug(slug);

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  if (!collection) {
    notFound();
  }

  const handleOpenQuickView = (product: Product) => {
    setQuickViewProduct(product);
  };

  const handleCloseQuickView = () => {
    setQuickViewProduct(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F8] selection:bg-[#5C061D] selection:text-[#C9A227]">
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Header */}
      <Header onOpenQuickView={handleOpenQuickView} />

      {/* Main Collection Content */}
      <main className="flex-1">
        <CollectionPage
          collection={collection}
          onOpenQuickView={handleOpenQuickView}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Drawers & Modals */}
      <CartDrawer />
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={handleCloseQuickView}
      />
    </div>
  );
}
