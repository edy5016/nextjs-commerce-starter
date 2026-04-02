import type { Product, Category } from "@/lib/types";

// 목 상품 데이터 — 16개 상품, 4개 카테고리
export const products: Product[] = [
  // 전자기기
  {
    id: "elec-001",
    name: "프리미엄 무선 이어버드",
    description:
      "노이즈 캔슬링 기능을 탑재한 프리미엄 무선 이어버드. 최대 30시간 재생, IPX5 방수 등급으로 어디서든 편안한 음악 감상이 가능합니다.",
    price: 189000,
    image: "https://picsum.photos/seed/elec-001/600/600",
    category: "electronics",
    stock: 25,
    rating: 4.5,
    features: [
      "액티브 노이즈 캔슬링",
      "30시간 배터리",
      "IPX5 방수",
      "무선 충전 지원",
    ],
  },
  {
    id: "elec-002",
    name: "스마트 워치 프로",
    description:
      "건강 모니터링과 피트니스 추적을 위한 올인원 스마트 워치. AMOLED 디스플레이와 5일간의 배터리 수명을 자랑합니다.",
    price: 349000,
    image: "https://picsum.photos/seed/elec-002/600/600",
    category: "electronics",
    stock: 15,
    rating: 4.8,
    features: [
      "1.4인치 AMOLED",
      "심박수/산소포화도 측정",
      "GPS 내장",
      "5일 배터리",
    ],
  },
  {
    id: "elec-003",
    name: "포터블 블루투스 스피커",
    description:
      "360도 서라운드 사운드를 제공하는 휴대용 블루투스 스피커. 강력한 베이스와 선명한 고음을 어디서든 즐기세요.",
    price: 79000,
    image: "https://picsum.photos/seed/elec-003/600/600",
    category: "electronics",
    stock: 40,
    rating: 4.3,
    features: [
      "360도 사운드",
      "12시간 재생",
      "IPX7 방수",
      "듀얼 페어링",
    ],
  },
  {
    id: "elec-004",
    name: "미니 프로젝터 HD",
    description:
      "주머니에 들어가는 미니 프로젝터. Full HD 해상도로 어디서든 대화면 영상 감상이 가능합니다.",
    price: 459000,
    image: "https://picsum.photos/seed/elec-004/600/600",
    category: "electronics",
    stock: 8,
    rating: 4.1,
    features: [
      "1080p Full HD",
      "200 ANSI 루멘",
      "자동 키스톤 보정",
      "내장 스피커",
    ],
  },

  // 의류
  {
    id: "cloth-001",
    name: "오버사이즈 코튼 셔츠",
    description:
      "100% 유기농 코튼으로 제작된 편안한 오버사이즈 셔츠. 사계절 내내 착용 가능한 베이직 아이템입니다.",
    price: 59000,
    image: "https://picsum.photos/seed/cloth-001/600/600",
    category: "clothing",
    stock: 100,
    rating: 4.6,
    features: [
      "100% 유기농 코튼",
      "오버사이즈 핏",
      "세탁기 사용 가능",
      "Free 사이즈",
    ],
  },
  {
    id: "cloth-002",
    name: "슬림핏 치노 팬츠",
    description:
      "세련된 실루엣의 슬림핏 치노 팬츠. 스트레치 원단으로 편안한 착용감을 제공합니다.",
    price: 69000,
    image: "https://picsum.photos/seed/cloth-002/600/600",
    category: "clothing",
    stock: 60,
    rating: 4.4,
    features: [
      "스트레치 원단",
      "슬림핏 실루엣",
      "구김 방지",
      "다양한 컬러",
    ],
  },
  {
    id: "cloth-003",
    name: "캐시미어 블렌드 니트",
    description:
      "캐시미어 블렌드 소재로 부드러운 촉감과 보온성을 겸비한 프리미엄 니트. 격식 있는 자리에도 어울립니다.",
    price: 129000,
    image: "https://picsum.photos/seed/cloth-003/600/600",
    category: "clothing",
    stock: 30,
    rating: 4.7,
    features: [
      "캐시미어 30% 블렌드",
      "레귤러 핏",
      "드라이클리닝 권장",
      "안티필링 처리",
    ],
  },
  {
    id: "cloth-004",
    name: "라이트 다운 재킷",
    description:
      "가볍고 따뜻한 라이트 다운 재킷. 패커블 디자인으로 휴대성이 뛰어나며 간절기에 최적입니다.",
    price: 159000,
    image: "https://picsum.photos/seed/cloth-004/600/600",
    category: "clothing",
    stock: 20,
    rating: 4.5,
    features: [
      "구스 다운 90%",
      "패커블 디자인",
      "경량 100g",
      "발수 코팅",
    ],
  },

  // 홈/리빙
  {
    id: "home-001",
    name: "아로마 디퓨저 세트",
    description:
      "초음파 방식의 아로마 디퓨저와 에센셜 오일 3종 세트. 은은한 조명과 함께 릴랙스한 공간을 만들어 줍니다.",
    price: 45000,
    image: "https://picsum.photos/seed/home-001/600/600",
    category: "home",
    stock: 50,
    rating: 4.4,
    features: [
      "초음파 가습 방식",
      "7색 LED 조명",
      "에센셜 오일 3종 포함",
      "타이머 기능",
    ],
  },
  {
    id: "home-002",
    name: "세라믹 머그컵 세트",
    description:
      "수작업으로 만든 세라믹 머그컵 4개 세트. 모던한 디자인과 편안한 그립감이 특징입니다.",
    price: 38000,
    image: "https://picsum.photos/seed/home-002/600/600",
    category: "home",
    stock: 35,
    rating: 4.6,
    features: [
      "수작업 제작",
      "4개 세트",
      "식기세척기 가능",
      "전자레인지 가능",
    ],
  },
  {
    id: "home-003",
    name: "리넨 쿠션 커버",
    description:
      "내추럴한 리넨 소재의 쿠션 커버. 사계절 사용 가능하며 세탁할수록 부드러워집니다.",
    price: 25000,
    image: "https://picsum.photos/seed/home-003/600/600",
    category: "home",
    stock: 80,
    rating: 4.3,
    features: [
      "100% 리넨",
      "45x45cm",
      "히든 지퍼",
      "세탁기 사용 가능",
    ],
  },
  {
    id: "home-004",
    name: "월넛 우드 트레이",
    description:
      "천연 월넛 원목으로 제작된 서빙 트레이. 우아한 결이 살아있어 인테리어 소품으로도 활용 가능합니다.",
    price: 55000,
    image: "https://picsum.photos/seed/home-004/600/600",
    category: "home",
    stock: 25,
    rating: 4.8,
    features: [
      "천연 월넛 원목",
      "식품 안전 코팅",
      "손잡이 일체형",
      "40x25cm",
    ],
  },

  // 액세서리
  {
    id: "acc-001",
    name: "미니멀 가죽 지갑",
    description:
      "풀그레인 소가죽으로 제작된 슬림 지갑. 카드 6장, 지폐 수납이 가능한 미니멀 디자인입니다.",
    price: 89000,
    image: "https://picsum.photos/seed/acc-001/600/600",
    category: "accessories",
    stock: 45,
    rating: 4.7,
    features: [
      "풀그레인 소가죽",
      "카드 슬롯 6개",
      "RFID 차단",
      "슬림 디자인",
    ],
  },
  {
    id: "acc-002",
    name: "캔버스 토트백",
    description:
      "두꺼운 캔버스 원단의 대용량 토트백. 노트북과 일상 소지품을 넉넉하게 수납할 수 있습니다.",
    price: 42000,
    image: "https://picsum.photos/seed/acc-002/600/600",
    category: "accessories",
    stock: 55,
    rating: 4.2,
    features: [
      "16oz 캔버스",
      "내부 포켓 2개",
      "15인치 노트북 수납",
      "가죽 손잡이",
    ],
  },
  {
    id: "acc-003",
    name: "스테인리스 텀블러",
    description:
      "이중 진공 단열 구조의 스테인리스 텀블러. 뜨거운 음료 12시간, 차가운 음료 24시간 보온/보냉이 가능합니다.",
    price: 35000,
    image: "https://picsum.photos/seed/acc-003/600/600",
    category: "accessories",
    stock: 70,
    rating: 4.5,
    features: [
      "이중 진공 단열",
      "500ml 용량",
      "BPA 프리",
      "원터치 오픈",
    ],
  },
  {
    id: "acc-004",
    name: "클래식 선글라스",
    description:
      "UV400 자외선 차단 기능의 클래식 선글라스. 편광 렌즈로 눈부심을 효과적으로 줄여줍니다.",
    price: 68000,
    image: "https://picsum.photos/seed/acc-004/600/600",
    category: "accessories",
    stock: 30,
    rating: 4.4,
    features: [
      "UV400 차단",
      "편광 렌즈",
      "초경량 프레임",
      "하드 케이스 포함",
    ],
  },
];

// 상품 ID로 조회 — 존재하지 않으면 undefined 반환
export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

// 카테고리별 상품 필터
export function getProductsByCategory(category: Category): Product[] {
  return products.filter((product) => product.category === category);
}

// 추천 상품 (평점 4.5 이상, 최대 count개)
export function getFeaturedProducts(count: number = 8): Product[] {
  return products
    .filter((product) => product.rating >= 4.5)
    .slice(0, count);
}

// 모든 카테고리 목록
export function getCategories(): Category[] {
  return [...new Set(products.map((product) => product.category))];
}
