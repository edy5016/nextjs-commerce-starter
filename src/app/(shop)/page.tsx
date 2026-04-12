import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/features/products/product-grid";
import { getFeaturedProducts } from "@/lib/data";

export default function HomePage() {
  const featured = getFeaturedProducts(8);

  return (
    <>
      {/* 히어로 섹션 */}
      <section className="border-b bg-muted/30">
        <div className="container mx-auto flex flex-col items-center gap-6 px-4 py-20 text-center lg:py-28">
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight lg:text-5xl">
            프리미엄 쇼핑 경험을
            <br />
            지금 시작하세요
          </h1>
          <p className="max-w-lg text-lg text-muted-foreground">
            엄선된 상품을 합리적인 가격에 만나보세요. 빠른 배송과 무료 반품으로
            안심하고 쇼핑할 수 있습니다.
          </p>
          <div className="flex gap-3">
            <Button size="lg" asChild>
              <Link href="/products">
                전체 상품 보기
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 추천 상품 섹션 */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold">추천 상품</h2>
          <Button variant="ghost" asChild>
            <Link href="/products">
              전체 보기
              <ArrowRight />
            </Link>
          </Button>
        </div>
        <ProductGrid products={featured} />
      </section>
    </>
  );
}
