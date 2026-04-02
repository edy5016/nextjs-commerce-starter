import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { useShallow } from "zustand/react/shallow";
import type { Product, CartItem } from "@/lib/types";

// 장바구니 스토어 상태 타입
interface CartState {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

// Zustand 스토어 — persist 미들웨어로 localStorage 자동 동기화
export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      // 장바구니에 상품 추가 — 이미 있으면 수량 +1
      addItem: (product: Product) =>
        set((state) => {
          const existing = state.items.find(
            (item) => item.product.id === product.id
          );

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }

          return { items: [...state.items, { product, quantity: 1 }] };
        }),

      // 장바구니에서 상품 제거
      removeItem: (productId: string) =>
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        })),

      // 수량 변경 — 0 이하이면 제거
      updateQuantity: (productId: string, quantity: number) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter(
                (item) => item.product.id !== productId
              ),
            };
          }

          return {
            items: state.items.map((item) =>
              item.product.id === productId ? { ...item, quantity } : item
            ),
          };
        }),

      // 장바구니 비우기
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// === 안전한 커스텀 훅 — selector 패턴으로 필요한 상태만 구독 ===

// 장바구니 아이템 목록
export const useCartItems = () => useCartStore((state) => state.items);

// 장바구니 액션들 — useShallow로 얕은 비교 적용 (React 19 무한 루프 방지)
export const useCartActions = () =>
  useCartStore(
    useShallow((state) => ({
      addItem: state.addItem,
      removeItem: state.removeItem,
      updateQuantity: state.updateQuantity,
      clearCart: state.clearCart,
    }))
  );

// 장바구니 총 아이템 수
export const useCartTotalItems = () =>
  useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );

// 장바구니 총 금액
export const useCartTotalPrice = () =>
  useCartStore((state) =>
    state.items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    )
  );
