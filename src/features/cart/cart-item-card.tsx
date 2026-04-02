"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuantitySelector } from "@/features/cart/quantity-selector";
import { useCartActions } from "@/features/cart/cart-store";
import { formatPrice } from "@/lib/utils";
import type { CartItem } from "@/lib/types";

interface CartItemCardProps {
  item: CartItem;
}

export function CartItemCard({ item }: CartItemCardProps) {
  const { updateQuantity, removeItem } = useCartActions();

  return (
    <div className="flex gap-4 py-4">
      {/* 상품 이미지 */}
      <Link
        href={`/products/${item.product.id}`}
        className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-muted"
      >
        <Image
          src={item.product.image}
          alt={item.product.name}
          fill
          sizes="80px"
          className="object-cover"
        />
      </Link>

      {/* 상품 정보 */}
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/products/${item.product.id}`}
            className="text-sm font-medium leading-snug hover:underline line-clamp-2"
          >
            {item.product.name}
          </Link>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={() => removeItem(item.product.id)}
            aria-label="삭제"
          >
            <Trash2 />
          </Button>
        </div>

        <div className="flex items-center justify-between">
          <QuantitySelector
            quantity={item.quantity}
            onQuantityChange={(q) => updateQuantity(item.product.id, q)}
            max={item.product.stock}
          />
          <span className="text-sm font-bold">
            {formatPrice(item.product.price * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
