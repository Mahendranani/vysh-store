import { notFound } from "next/navigation";
import { COLLECTIONS, getCollectionBySlug } from "@/data/collections";
import { CollectionSlugClient } from "./CollectionSlugClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return COLLECTIONS.map((collection) => ({
    slug: collection.slug,
  }));
}

export default async function CollectionSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  return <CollectionSlugClient collection={collection} />;
}
