"use client";

import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useCartTotalPrice, useCartTotalItems } from "@/features/cart/cart-store";
import { formatPrice } from "@/lib/utils";

export function CartSummary() {
  const totalPrice = useCartTotalPrice();
  const totalItems = useCartTotalItems();

  return (
    <div className="rounded-lg border bg-card p-6">
      <h3 className="text-lg font-bold">주문 요약</h3>
      <Separator className="my-4" />

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            상품 수량 ({totalItems}개)
          </span>
          <span>{formatPrice(totalPrice)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">배송비</span>
          <span className="text-green-600">무료</span>
        </div>
      </div>

      <Separator className="my-4" />

      <div className="flex justify-between text-base font-bold">
        <span>총 결제금액</span>
        <span>{formatPrice(totalPrice)}</span>
      </div>

      <Button className="mt-6 w-full" size="lg" disabled>
        결제하기 (준비 중)
      </Button>
    </div>
  );
}
