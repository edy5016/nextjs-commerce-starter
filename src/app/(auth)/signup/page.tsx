import { type Metadata } from "next"
import { SignupForm } from "@/features/auth/signup-form"

export const metadata: Metadata = {
  title: "회원가입 | ShopStarter",
  description: "새 계정을 만들고 쇼핑을 시작하세요.",
}

export default function SignupPage() {
  return <SignupForm />
}
