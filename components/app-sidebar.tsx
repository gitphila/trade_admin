"use client"

import { BarChart3, Users, Home, DollarSign, ChevronLeft } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"

const menuItems = [
  {
    title: "대시보드",
    url: "/",
    icon: Home,
  },
  {
    title: "정산",
    url: "/settlements",
    icon: DollarSign,
  },
  {
    title: "추천인 관리",
    url: "/referrer-management",
    icon: Users,
    additionalPaths: ["/referrers"],
  },
]

export function AppSidebar() {
  const pathname = usePathname()
  const { toggleSidebar, open } = useSidebar()

  // 디버깅용 (문제 해결 후 제거)
  console.log('Current pathname:', pathname)

  const isActive = (item: typeof menuItems[0]) => {
    const itemUrl = item.url
    
    if (itemUrl === '/') {
      // 대시보드는 /, /organizations, /organizations/[id] 모두에서 활성화
      return pathname === '/' || pathname === '' || pathname.startsWith('/organizations')
    }
    
    // 기본 URL 체크
    if (pathname.startsWith(itemUrl)) {
      return true
    }
    
    // 추가 경로 체크
    if (item.additionalPaths) {
      return item.additionalPaths.some(path => pathname.startsWith(path))
    }
    
    return false
  }

  return (
    <Sidebar className="border-r" collapsible="icon">
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <BarChart3 className="h-4 w-4" />
          </div>
          {open && <span className="text-lg font-semibold">Q-Trade Admin</span>}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={isActive(item)}
                    tooltip={item.title}
                    className={isActive(item) ? "border-l-4 border-l-primary" : ""}
                  >
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <Button
          variant="ghost"
          className="w-full justify-start"
          onClick={toggleSidebar}
        >
          <ChevronLeft className={`h-4 w-4 transition-transform ${!open ? 'rotate-180' : ''}`} />
          {open && <span className="ml-2">사이드바 접기</span>}
        </Button>
      </SidebarFooter>
    </Sidebar>
  )
}
