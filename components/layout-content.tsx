'use client'

import { usePathname } from 'next/navigation'
import { useAuth } from '@/components/auth-provider'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/app-sidebar'
import { Loader2 } from 'lucide-react'

const PUBLIC_PATHS = ['/login', '/register', '/forgot-password']

export function LayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { isLoading, isAuthenticated } = useAuth()
  const isPublicPath = PUBLIC_PATHS.includes(pathname)

  // 로딩 중
  if (isLoading && !isPublicPath) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">로딩 중...</p>
        </div>
      </div>
    )
  }

  // 공개 페이지 (로그인, 회원가입 등)
  if (isPublicPath) {
    return <>{children}</>
  }

  // 인증된 사용자 - 사이드바 포함 레이아웃
  if (isAuthenticated) {
    return (
      <SidebarProvider>
        <div className="flex min-h-screen w-full">
          <AppSidebar />
          <main className="flex-1 overflow-auto">{children}</main>
        </div>
      </SidebarProvider>
    )
  }

  // 인증되지 않은 경우 (리다이렉트 처리는 AuthProvider에서)
  return null
}
