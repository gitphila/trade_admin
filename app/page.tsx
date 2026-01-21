'use client'

import { Topbar } from "@/components/topbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CalendarDateRangePicker } from "@/components/date-range-picker"
import { OrganizationCard } from "@/components/organization-card"
import { DollarSign, TrendingUp, Users, Plus, Building2, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Skeleton } from "@/components/ui/skeleton"
import { useToast } from "@/hooks/use-toast"

// TODO: 백엔드 연결 시 import 복원
// import { getAllOrganizations, getOrganizationStatistics, type OrganizationListItem, type OrganizationStatistics } from "@/lib/admin"

// 임시 타입 정의 (나중에 백엔드 연결 시 제거)
type OrganizationListItem = {
  id: number
  name: string
  code: string
  is_active: boolean
  created_at: string
  updated_at: string
}

type OrganizationStatistics = {
  organization_id: number
  total_users: number
  active_users: number
  total_balance: number
  total_transactions: number
  total_promotions: number
  active_promotions: number
  total_referrers?: number
}

// 임시 더미 데이터
const dummyOrganizations: OrganizationListItem[] = [
  { id: 1, name: "업체명1", code: "ORG001", is_active: true, created_at: new Date(2024, 2, 15).toISOString(), updated_at: new Date(2025, 11, 10).toISOString() },
  { id: 2, name: "업체명2", code: "ORG002", is_active: true, created_at: new Date(2023, 8, 22).toISOString(), updated_at: new Date(2026, 0, 5).toISOString() },
  { id: 3, name: "업체명3", code: "ORG003", is_active: true, created_at: new Date(2024, 6, 8).toISOString(), updated_at: new Date(2025, 10, 28).toISOString() },
  { id: 4, name: "업체명4", code: "ORG004", is_active: false, created_at: new Date(2023, 11, 3).toISOString(), updated_at: new Date(2025, 9, 15).toISOString() },
]

const dummyStatistics = new Map<number, OrganizationStatistics>([
  [1, { organization_id: 1, total_users: 150, active_users: 120, total_balance: 5000000, total_transactions: 450, total_promotions: 10, active_promotions: 7, total_referrers: 25}],
  [2, { organization_id: 2, total_users: 200, active_users: 180, total_balance: 8000000, total_transactions: 680, total_promotions: 15, active_promotions: 12, total_referrers: 42 }],
  [3, { organization_id: 3, total_users: 100, active_users: 85, total_balance: 3500000, total_transactions: 320, total_promotions: 8, active_promotions: 5, total_referrers: 18 }],
  [4, { organization_id: 4, total_users: 50, active_users: 30, total_balance: 1200000, total_transactions: 150, total_promotions: 3, active_promotions: 2, total_referrers: 8 }],
])

export default function Dashboard() {
  const router = useRouter()
  const [organizations, setOrganizations] = useState<OrganizationListItem[]>([])
  const [statistics, setStatistics] = useState<Map<number, OrganizationStatistics>>(new Map())
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const { toast } = useToast()

  useEffect(() => {
    loadOrganizations()
  }, [])

  const loadOrganizations = async () => {
    // TODO: 백엔드 연결 - 임시로 더미 데이터 사용
    setIsLoading(true)
    setTimeout(() => {
      setOrganizations(dummyOrganizations)
      setStatistics(dummyStatistics)
      setIsLoading(false)
    }, 500)

    // 나중에 실제 백엔드 연결 시 사용할 코드:
    // try {
    //   setIsLoading(true)
    //   const response = await getAllOrganizations({ page_size: 100 })
    //   setOrganizations(response.items)
    //   
    //   const statsPromises = response.items.map(org => 
    //     getOrganizationStatistics(org.id).catch(() => null)
    //   )
    //   const statsResults = await Promise.all(statsPromises)
    //   
    //   const statsMap = new Map<number, OrganizationStatistics>()
    //   statsResults.forEach(stat => {
    //     if (stat) statsMap.set(stat.organization_id, stat)
    //   })
    //   setStatistics(statsMap)
    // } catch (error) {
    //   console.error('조직 목록 조회 실패:', error)
    //   toast({
    //     title: "오류",
    //     description: "조직 목록을 불러오는데 실패했습니다.",
    //     variant: "destructive",
    //   })
    // } finally {
    //   setIsLoading(false)
    // }
  }

  const filteredOrganizations = organizations.filter(org =>
    org.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    org.code.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const totalStats = {
    totalOrgs: organizations.length,
    activeOrgs: organizations.filter(o => o.is_active).length,
    totalUsers: Array.from(statistics.values()).reduce((sum, s) => sum + s.total_users, 0),
    activeUsers: Array.from(statistics.values()).reduce((sum, s) => sum + s.active_users, 0),
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar />

      <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">대시보드</h2>
          <div className="flex items-center space-x-2">
            <CalendarDateRangePicker />
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              새 조직 추가
            </Button>
          </div>
        </div>

        {/* 통계 카드 */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">총 조직 수</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalStats.totalOrgs}</div>
              <p className="text-xs text-muted-foreground">
                활성: {totalStats.activeOrgs}개
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">총 사용자 수</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalStats.totalUsers}</div>
              <p className="text-xs text-muted-foreground">
                활성: {totalStats.activeUsers}명
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">총 거래 액수</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ₩{Array.from(statistics.values())
                  .reduce((sum, s) => sum + s.total_balance, 0)
                  .toLocaleString('ko-KR')}
              </div>
              <p className="text-xs text-muted-foreground">전체 조직 합계</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">총 거래 수</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {Array.from(statistics.values())
                  .reduce((sum, s) => sum + s.total_transactions, 0)
                  .toLocaleString('ko-KR')}
              </div>
              <p className="text-xs text-muted-foreground">전체 거래</p>
            </CardContent>
          </Card>
        </div>

        {/* 검색 및 필터 */}
        <div className="flex items-center space-x-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="조직명 또는 코드로 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Organizations 카드 그리드 */}
        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2">
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-12 w-12 rounded-lg" />
                  <Skeleton className="h-4 w-32 mt-2" />
                  <Skeleton className="h-3 w-24" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-20 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredOrganizations.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center h-64">
              <Building2 className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-lg font-medium">조직이 없습니다</p>
              <p className="text-sm text-muted-foreground">
                {searchQuery ? '검색 결과가 없습니다' : '새 조직을 추가해보세요'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredOrganizations.map((org) => (
              <OrganizationCard
                key={org.id}
                organization={org}
                statistics={statistics.get(org.id)}
                onViewDetails={() => {
                  router.push(`/organizations/${org.id}`)
                }}
                onEdit={() => {
                  console.log('Edit:', org.id)
                  // TODO: 수정 모달 열기
                }}
                onToggleStatus={async () => {
                  console.log('Toggle status:', org.id)
                  // TODO: 상태 변경 구현
                  await loadOrganizations()
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
