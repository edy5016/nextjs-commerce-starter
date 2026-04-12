import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ProductImage } from "@/features/products/product-image";
import { AddToCartButton } from "@/features/cart/add-to-cart-button";
import { products, getProductById } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { CATEGORY_LABELS } from "@/lib/types";

// SSG — 빌드 시점에 모든 상품 상세 페이지를 정적 생성
export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

// SEO — 상품별 동적 메타데이터 생성
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return { title: "상품을 찾을 수 없습니다" };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.image, width: 600, height: 600 }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
        {/* 상품 이미지 */}
        <ProductImage
          src={product.image}
          alt={product.name}
          priority
          className="w-full"
        />

        {/* 상품 정보 */}
        <div className="flex flex-col gap-6">
          <div>
            <Badge variant="secondary" className="mb-3">
              {CATEGORY_LABELS[product.category]}
            </Badge>
            <h1 className="text-3xl font-bold">{product.name}</h1>

            {/* 평점 */}
            <div className="mt-2 flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(product.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-muted-foreground"
                  }`}
                />
              ))}
              <span className="ml-1 text-sm text-muted-foreground">
                ({product.rating})
              </span>
            </div>
          </div>

          {/* 가격 */}
          <p className="text-3xl font-bold">{formatPrice(product.price)}</p>

          {/* 재고 */}
          <p className="text-sm text-muted-foreground">
            {product.stock > 0
              ? `재고 ${product.stock}개`
              : "품절"}
          </p>

          {/* 장바구니 추가 */}
          <AddToCartButton product={product} />

          <Separator />

          {/* 상품 설명 */}
          <div>
            <h2 className="text-lg font-semibold">상품 설명</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              {product.description}
            </p>
          </div>

          {/* 상품 특징 */}
          {product.features && product.features.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold">주요 특징</h2>
              <ul className="mt-2 space-y-1">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
