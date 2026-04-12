@AGENTS.md

# nextjs-commerce-starter

한국어 이커머스 쇼핑몰 스타터킷. 실제 API 없이 정적 mock 데이터 기반으로 동작한다.

**스택**: Next.js 16.2 · React 19 · TypeScript 5 · Tailwind CSS 4 · shadcn/ui (radix-nova) · Zustand 5 · Sonner

## 개발 명령어

```bash
npm run dev    # 개발 서버 (localhost:3000)
npm run build  # 프로덕션 빌드
npm run lint   # ESLint 검사
```

## ⚠️ Breaking Changes — 학습 데이터와 다른 API들

### Next.js 16: params / searchParams는 Promise 타입

```tsx
// ✅ 올바름 (Next.js 16)
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
}

// ✅ searchParams도 동일
export default async function Page({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
}

// ❌ 틀림 (이전 방식 — 이제 동작 안 함)
export default function Page({ params }: { params: { id: string } }) {
  const { id } = params; // Promise를 객체처럼 접근 — 오류
}
```

새 코드 작성 전 `node_modules/next/dist/docs/` 해당 가이드 확인.

### Tailwind CSS 4: CSS-first 설정

- `tailwind.config.js` **없음**. 설정은 `src/app/globals.css`의 CSS 변수로 정의
- `@tailwind base/components/utilities` 지시문 **없음**. `@import "tailwindcss"` 사용
- 테마 커스터마이징: `globals.css` 내 `@theme` 블록 수정

### shadcn: radix-nova 스타일 + 단일 패키지 Radix UI

```tsx
// ✅ 올바름 — 단일 radix-ui 패키지
import { Slot } from "radix-ui"
import { Dialog as DialogPrimitive } from "radix-ui"

// ❌ 틀림 — 개별 패키지 (이 프로젝트에 없음)
import { Slot } from "@radix-ui/react-slot"
```

새 shadcn 컴포넌트 추가: `npx shadcn add <component>`

## 아키텍처

```
src/
  app/           # App Router 라우트 — Server Components 기본
    products/
      [id]/      # generateStaticParams로 SSG
    cart/
  components/
    layout/      # header.tsx, footer.tsx (레이아웃 전용)
    ui/          # shadcn 자동 생성 — 직접 수정 주의
  features/      # 도메인별 기능 묶음
    cart/        # 장바구니 (store, 컴포넌트, provider)
    products/    # 상품 표시 컴포넌트
  lib/
    types.ts     # Product, CartItem, Category 타입
    data.ts      # Mock 데이터 + 순수 동기 조회 함수
    constants.ts # SITE_NAME, NAV_LINKS, FOOTER_LINKS
    utils.ts     # cn(), formatPrice()
```

**새 기능 추가**: `src/features/<domain>/` 아래 신규 폴더 생성

## 코딩 규칙

### Server/Client 분리

- App Router 기본은 **Server Component** — `"use client"` 최소화
- `"use client"` 필요 조건: Zustand 훅 사용, 브라우저 API, 이벤트 핸들러, useState/useEffect
- 클라이언트 컴포넌트는 트리 **하단**으로 밀어 범위 최소화

### Zustand Hydration 패턴 (필수)

persist 미들웨어로 localStorage를 사용하면 SSR/클라이언트 불일치가 발생한다. 이를 방지하는 패턴:

```tsx
// cart-provider.tsx 패턴 — 새 store 추가 시 동일하게 적용
const HydrationContext = createContext(false);
export const useHydration = () => useContext(HydrationContext);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return <HydrationContext.Provider value={hydrated}>{children}</HydrationContext.Provider>;
}

// Zustand 상태에 의존하는 컴포넌트에서
const hydrated = useHydration();
if (!hydrated) return <Skeleton />;
```

### Zustand 셀렉터 패턴

```typescript
// ✅ 세분화된 셀렉터 export — 불필요한 리렌더 방지
export const useCartItems = () => useCartStore((state) => state.items);
export const useCartTotalItems = () => useCartStore((state) =>
  state.items.reduce((acc, item) => acc + item.quantity, 0)
);
// 객체/배열 반환 시 useShallow 사용
import { useShallow } from "zustand/react/shallow";
export const useCartActions = () => useCartStore(useShallow((state) => ({
  addItem: state.addItem,
  removeItem: state.removeItem,
})));
```

### 네이밍 컨벤션

- 파일: `<feature>-<component>.tsx` (예: `cart-item-card.tsx`, `product-grid.tsx`)
- 컴포넌트: PascalCase
- Path alias: `@/` = `src/`

## 데이터 레이어

- **정적 mock 데이터** (`src/lib/data.ts`) — 외부 API 호출 없음
- 상품 16개, 카테고리 4개: `"electronics" | "clothing" | "home" | "accessories"`
- 데이터 함수는 모두 **동기** 순수 함수 (API 연동 시 async로 변환)
- 가격은 **원화(KRW)**. `formatPrice(price)` → `"₩12,000"` 형식

## 한국어/지역화

- 모든 UI 텍스트는 **한국어**로 작성
- HTML `lang="ko"` 설정됨
- 카테고리 한국어 라벨: `CATEGORY_LABELS` (src/lib/types.ts)
- 가격 표시: KRW (₩ 기호), `formatPrice()` 함수 사용
