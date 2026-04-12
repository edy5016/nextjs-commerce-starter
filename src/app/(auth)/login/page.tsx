import { type Metadata } from "next"
import { LoginForm } from "@/features/auth/login-form"

export const metadata: Metadata = {
  title: "로그인 | ShopStarter",
  description: "이메일과 비밀번호로 로그인하세요.",
}

export default function LoginPage() {
  return <LoginForm />
}
