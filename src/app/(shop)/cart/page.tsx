import type { Metadata } from "next";
import { CartContent } from "@/features/cart/cart-content";

export const metadata: Metadata = {
  title: "장바구니",
  description: "장바구니에 담긴 상품을 확인하고 주문하세요.",
};

export default function CartPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">장바구니</h1>
      <CartContent />
    </div>
  );
}
