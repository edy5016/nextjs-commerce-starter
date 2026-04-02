"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CartItemCard } from "@/features/cart/cart-item-card";
import {
  useCartItems,
  useCartTotalItems,
  useCartTotalPrice,
} from "@/features/cart/cart-store";
import { useHydration } from "@/features/cart/cart-provider";
import { formatPrice } from "@/lib/utils";

export function CartSheet() {
  const items = useCartItems();
  const totalItems = useCartTotalItems();
  const totalPrice = useCartTotalPrice();
  const mounted = useHydration();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <ShoppingBag />
          {mounted && totalItems > 0 && (
            <Badge className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center p-0 text-[10px]">
              {totalItems}
            </Badge>
          )}
          <span className="sr-only">장바구니</span>
        </Button>
      </SheetTrigger>

      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>장바구니 ({totalItems})</SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            <div>
              <p className="font-medium">장바구니가 비었습니다</p>
              <p className="mt-1 text-sm text-muted-foreground">
                마음에 드는 상품을 담아보세요
              </p>
            </div>
            <SheetClose asChild>
              <Button variant="outline" asChild>
                <Link href="/products">쇼핑 계속하기</Link>
              </Button>
            </SheetClose>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4">
              {items.map((item) => (
                <div key={item.product.id}>
                  <CartItemCard item={item} />
                  <Separator />
                </div>
              ))}
            </div>

            <SheetFooter className="border-t pt-4">
              <div className="flex w-full justify-between text-base font-bold">
                <span>합계</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <SheetClose asChild>
                <Button className="w-full" size="lg" asChild>
                  <Link href="/cart">장바구니 보기</Link>
                </Button>
              </SheetClose>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
