"use client";

import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCartActions } from "@/features/cart/cart-store";
import type { Product } from "@/lib/types";

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const [added, setAdded] = useState(false);
  const { addItem } = useCartActions();

  const handleAdd = () => {
    if (product.stock === 0) return;

    addItem(product);
    setAdded(true);
    toast.success(`${product.name}이(가) 장바구니에 추가되었습니다.`);

    setTimeout(() => setAdded(false), 1500);
  };

  if (product.stock === 0) {
    return (
      <Button size="lg" disabled className="w-full">
        품절
      </Button>
    );
  }

  return (
    <Button size="lg" onClick={handleAdd} className="w-full" disabled={added}>
      {added ? (
        <>
          <Check />
          추가됨
        </>
      ) : (
        <>
          <ShoppingCart />
          장바구니에 담기
        </>
      )}
    </Button>
  );
}
