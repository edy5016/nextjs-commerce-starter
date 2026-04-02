import Link from "next/link";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { ProductGrid } from "@/features/products/product-grid";
import { products, getProductsByCategory } from "@/lib/data";
import { CATEGORY_LABELS, type Category } from "@/lib/types";

export const metadata: Metadata = {
  title: "전체 상품",
  description: "다양한 카테고리의 프리미엄 상품을 만나보세요.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  // 유효한 카테고리인지 확인
  const validCategories = Object.keys(CATEGORY_LABELS) as Category[];
  const activeCategory = validCategories.includes(category as Category)
    ? (category as Category)
    : undefined;

  const filteredProducts = activeCategory
    ? getProductsByCategory(activeCategory)
    : products;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          {activeCategory
            ? CATEGORY_LABELS[activeCategory]
            : "전체 상품"}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {filteredProducts.length}개의 상품
        </p>
      </div>

      {/* 카테고리 필터 */}
      <div className="mb-8 flex flex-wrap gap-2">
        <Link href="/products">
          <Badge variant={!activeCategory ? "default" : "outline"}>
            전체
          </Badge>
        </Link>
        {validCategories.map((cat) => (
          <Link key={cat} href={`/products?category=${cat}`}>
            <Badge variant={activeCategory === cat ? "default" : "outline"}>
              {CATEGORY_LABELS[cat]}
            </Badge>
          </Link>
        ))}
      </div>

      <ProductGrid products={filteredProducts} />
    </div>
  );
}
