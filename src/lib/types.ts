// 상품 타입 정의
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // 원화 단위 (정수, 예: 12000 = ₩12,000)
  image: string;
  category: Category;
  stock: number;
  rating: number; // 1~5
  features?: string[];
}

// 장바구니 아이템 — Product 기반 + 수량
export interface CartItem {
  product: Product;
  quantity: number;
}

// 카테고리 타입
export type Category = "electronics" | "clothing" | "home" | "accessories";

// 카테고리 한글 매핑
export const CATEGORY_LABELS: Record<Category, string> = {
  electronics: "전자기기",
  clothing: "의류",
  home: "홈/리빙",
  accessories: "액세서리",
};

// 네비게이션 링크 타입
export interface NavLink {
  label: string;
  href: string;
}
