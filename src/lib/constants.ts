import type { NavLink } from "@/lib/types";

// 사이트 메타데이터
export const SITE_NAME = "SHOP";
export const SITE_DESCRIPTION =
  "프리미엄 쇼핑 경험을 제공하는 온라인 스토어";

// 네비게이션 링크
export const NAV_LINKS: NavLink[] = [
  { label: "홈", href: "/" },
  { label: "전체 상품", href: "/products" },
  { label: "전자기기", href: "/products?category=electronics" },
  { label: "의류", href: "/products?category=clothing" },
  { label: "홈/리빙", href: "/products?category=home" },
  { label: "액세서리", href: "/products?category=accessories" },
];

// 푸터 링크
export const FOOTER_LINKS = {
  company: [
    { label: "회사 소개", href: "#" },
    { label: "채용", href: "#" },
    { label: "블로그", href: "#" },
  ],
  support: [
    { label: "고객센터", href: "#" },
    { label: "배송 안내", href: "#" },
    { label: "교환/반품", href: "#" },
  ],
  legal: [
    { label: "이용약관", href: "#" },
    { label: "개인정보처리방침", href: "#" },
    { label: "사업자정보", href: "#" },
  ],
};
