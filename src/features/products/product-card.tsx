import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProductImage } from "@/features/products/product-image";
import { formatPrice } from "@/lib/utils";
import { CATEGORY_LABELS } from "@/lib/types";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="group">
      <Card className="h-full transition-shadow hover:shadow-md">
        <ProductImage
          src={product.image}
          alt={product.name}
          priority={priority}
        />
        <CardContent className="flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-medium leading-snug line-clamp-2">
              {product.name}
            </h3>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold">
              {formatPrice(product.price)}
            </span>
            <Badge variant="secondary">
              {CATEGORY_LABELS[product.category]}
            </Badge>
          </div>
          {product.stock <= 5 && product.stock > 0 && (
            <p className="text-xs text-destructive">
              재고 {product.stock}개 남음
            </p>
          )}
          {product.stock === 0 && (
            <p className="text-xs text-muted-foreground">품절</p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
