"use client";

import { useState, useEffect, createContext, useContext } from "react";
import { Toaster } from "@/components/ui/sonner";

// Hydration 완료 여부를 하위 컴포넌트에서 확인할 수 있는 Context
const HydrationContext = createContext(false);

export function useHydration() {
  return useContext(HydrationContext);
}

// CartProvider — Zustand persist의 SSR hydration 불일치를 방지
// Toaster도 함께 포함하여 장바구니 추가 시 toast 알림을 사용할 수 있도록 함
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <HydrationContext.Provider value={mounted}>
      {children}
      <Toaster position="bottom-right" richColors />
    </HydrationContext.Provider>
  );
}
