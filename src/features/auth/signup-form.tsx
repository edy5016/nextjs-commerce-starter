"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function SignupForm() {
  const [isLoading, setIsLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsLoading(true)
    // 실제 회원가입 로직 연결 시 여기에 구현
    setTimeout(() => setIsLoading(false), 1000)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-12">
      <div className="w-full max-w-sm">
        {/* 로고 / 사이트명 */}
        <div className="mb-8 text-center">
          <Link href="/" className="inline-block text-2xl font-bold tracking-tight">
            ShopStarter
          </Link>
          <p className="mt-1 text-sm text-muted-foreground">쇼핑을 더 스마트하게</p>
        </div>

        <Card>
          <CardHeader className="border-b pb-4">
            <CardTitle className="text-lg">회원가입</CardTitle>
            <CardDescription>정보를 입력하고 계정을 만드세요</CardDescription>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent className="flex flex-col gap-5 pt-5">
              {/* 이름 */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="name">이름</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="홍길동"
                  autoComplete="name"
                  required
                />
              </div>

              {/* 이메일 */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="email">이메일</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  autoComplete="email"
                  required
                />
              </div>

              {/* 비밀번호 */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="password">비밀번호</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="8자 이상 입력"
                  autoComplete="new-password"
                  minLength={8}
                  required
                />
              </div>

              {/* 비밀번호 확인 */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="confirm-password">비밀번호 확인</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder="비밀번호 재입력"
                  autoComplete="new-password"
                  minLength={8}
                  required
                />
              </div>

              {/* 가입 버튼 */}
              <Button
                type="submit"
                className="mt-1 w-full"
                size="lg"
                disabled={isLoading}
              >
                {isLoading ? "가입 중..." : "회원가입하기"}
              </Button>
            </CardContent>
          </form>

          <CardFooter className="justify-center gap-1 text-sm text-muted-foreground">
            이미 계정이 있으신가요?
            <Link
              href="/login"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              로그인
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
