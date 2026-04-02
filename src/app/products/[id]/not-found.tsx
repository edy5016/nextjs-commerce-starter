import Link from "next/link";
import { PackageX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProductNotFound() {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center gap-6 px-4 py-24 text-center">
      <PackageX className="h-16 w-16 text-muted-foreground" />
      <div>
        <h1 className="text-2xl font-bold">상품을 찾을 수 없습니다</h1>
        <p className="mt-2 text-muted-foreground">
          요청하신 상품이 존재하지 않거나 삭제되었습니다.
        </p>
      </div>
      <Button asChild>
        <Link href="/products">전체 상품 보기</Link>
      </Button>
    </div>
  );
}
