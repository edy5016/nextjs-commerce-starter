"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CartItemCard } from "@/features/cart/cart-item-card";
import { CartSummary } from "@/features/cart/cart-summary";
import { useCartItems, useCartActions } from "@/features/cart/cart-store";
import { useHydration } from "@/features/cart/cart-provider";

export function CartContent() {
  const items = useCartItems();
  const { clearCart } = useCartActions();
  const mounted = useHydration();

  // hydration 전에는 로딩 상태 표시
  if (!mounted) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-primary" />
      </div>
    );
  }

  // 빈 장바구니
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 py-16 text-center">
        <ShoppingBag className="h-16 w-16 text-muted-foreground" />
        <div>
          <h2 className="text-xl font-bold">장바구니가 비었습니다</h2>
          <p className="mt-2 text-muted-foreground">
            마음에 드는 상품을 담아보세요
          </p>
        </div>
        <Button asChild>
          <Link href="/products">쇼핑 계속하기</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {/* 장바구니 아이템 목록 */}
      <div className="lg:col-span-2">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {items.length}개 상품
          </p>
          <Button variant="ghost" size="sm" onClick={clearCart}>
            전체 삭제
          </Button>
        </div>
        <Separator className="my-2" />
        {items.map((item) => (
          <div key={item.product.id}>
            <CartItemCard item={item} />
            <Separator />
          </div>
        ))}
      </div>

      {/* 주문 요약 */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <CartSummary />
      </div>
    </div>
  );
}
