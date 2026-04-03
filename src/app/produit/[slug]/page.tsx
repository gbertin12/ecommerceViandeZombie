import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductBySlug, products } from "@/data/products";
import ProductDetailClient from "./ProductDetailClient";

// TODO: Remplacer par fetchProductBySlug(slug) depuis Supabase — voir lib/supabase.ts

// Génère les routes statiques pour les 5 produits
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

// Métadonnées dynamiques par produit
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { slug } = params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Produit introuvable — H.S. Jerky" };
  return {
    title: `${product.name} — H.S. Jerky`,
    description: product.shortDescription,
  };
}

export default function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const product = getProductBySlug(slug);

  // 404 brutaliste si slug inconnu — notFound() lève une exception Next.js
  if (!product) notFound();

  return <ProductDetailClient product={product!} />;
}
