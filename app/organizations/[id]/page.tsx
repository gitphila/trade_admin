'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Topbar } from '@/components/topbar'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Skeleton } from '@/components/ui/skeleton'
import { useToast } from '@/hooks/use-toast'
import {
  Building2,
  Users,
  DollarSign,
  ArrowLeft,
  Edit,
  Settings,
  TrendingUp,
  Target,
} from 'lucide-react'

// 탭 컴포넌트 import
import { OverviewTab } from './components/overview-tab'
import { UsersTab } from './components/users-tab'
import { TransactionsTab } from './components/transactions-tab'
import { SettingsTab } from './components/settings-tab'
import { 
  MemberDailyProfitTab,
  TotalDailyProfitTab,
  MemberTotalProfitTab,
  MemberTransactionsTab,
  MemberHistoryTab 
} from './components'

// 임시 타입 정의 (나중에 백엔드 연결 시 제거)
type Organization = {
  id: number
  name: string
  code: string
  is_active: boolean
  created_at: string
  updated_at: string
  logo_url?: string
  admin_username?: string
  admin_email?: string
  max_users?: number
}

type OrganizationStatistics = {
  organization_id: number
  total_users: number
  active_users: number
  total_balance: number
  total_transactions: number
  total_referrers?: number
  active_promotions?: number
  monthly_transaction_amount?: number
}

type Referrer = {
  id: number
  username: string
  email: string
  referral_code: string
  user_count: number
  commission_rates: {
    binary_option: number
    crypto_trading: number
    overseas_stock: number
    overseas_futures: number
    forex: number
  }
}

type AdminUser = {
  id: number
  username: string
  email: string
  is_active: boolean
  role: string
  created_at: string
  last_login_at: string | null
  balance: number
}

type User = {
  id: string
  username: string
  name: string
  email: string
  status: "활성" | "비활성" | "정지"
  balance: number
  totalDeposit: number
  totalWithdraw: number
  transactionCount: number
  joinedAt: string
  lastLogin: string
}

type Transaction = {
  id: string
  userId: string
  userName: string
  type: "바이너리옵션" | "가상화폐" | "해외주식" | "선물거래" | "외환거래"
  symbol: string
  tradeType: "매수" | "매도"
  amount: number
  profit: number
  fee: number
  status: "체결" | "미체결" | "취소"
  entryPrice: number
  exitPrice: number
  leverage?: number
  createdAt: string
  description: string
}

export default function OrganizationDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const organizationId = parseInt(params.id as string)

  const [organization, setOrganization] = useState<Organization | null>(null)
  const [statistics, setStatistics] = useState<OrganizationStatistics | null>(null)
  const [referrers, setReferrers] = useState<Referrer[]>([])
  const [allUsers, setAllUsers] = useState<AdminUser[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingAllUsers, setIsLoadingAllUsers] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalUsers, setTotalUsers] = useState(0)

  useEffect(() => {
    if (organizationId) {
      loadOrganizationData()
    }
  }, [organizationId])

  const loadOrganizationData = async () => {
    // TODO: 백엔드 연결 - 임시로 더미 데이터 사용
    setIsLoading(true)
    setTimeout(() => {
      // 더미 조직 데이터
      setOrganization({
        id: organizationId,
        name: `업체명${organizationId}`,
        code: `ORG${String(organizationId).padStart(3, '0')}`,
        is_active: true,
        created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        updated_at: new Date().toISOString(),
        admin_username: 'admin_master',
        admin_email: 'admin@org001.com',
        max_users: 500,
      })
      
      // 더미 통계 데이터
      setStatistics({
        organization_id: organizationId,
        total_users: 150,
        active_users: 120,
        total_balance: 5000000,
        total_transactions: 450,
        total_referrers: 25,
        active_promotions: 12,
        monthly_transaction_amount: 15800000,
      })
      
      // 더미 추천인 데이터
      setReferrers([
        {
          id: 1,
          username: 'referrer_001',
          email: 'referrer001@example.com',
          referral_code: 'REF001',
          user_count: 45,
          commission_rates: {
            binary_option: 0.8,
            crypto_trading: 0.5,
            overseas_stock: 0.6,
            overseas_futures: 0.7,
            forex: 0.55,
          },
        },
        {
          id: 2,
          username: 'referrer_002',
          email: 'referrer002@example.com',
          referral_code: 'REF002',
          user_count: 32,
          commission_rates: {
            binary_option: 0.75,
            crypto_trading: 0.45,
            overseas_stock: 0.55,
            overseas_futures: 0.65,
            forex: 0.5,
          },
        },
        {
          id: 3,
          username: 'referrer_003',
          email: 'referrer003@example.com',
          referral_code: 'REF003',
          user_count: 28,
          commission_rates: {
            binary_option: 0.85,
            crypto_trading: 0.55,
            overseas_stock: 0.65,
            overseas_futures: 0.75,
            forex: 0.6,
          },
        },
      ])

      // 더미 회원 데이터 (거래 내역용)
      setUsers([
        {
          id: "1",
          username: "user_kim",
          name: "김철수",
          email: "kim@example.com",
          status: "활성",
          balance: 5000000,
          totalDeposit: 10000000,
          totalWithdraw: 5000000,
          transactionCount: 45,
          joinedAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
          lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: "2",
          username: "user_lee",
          name: "이영희",
          email: "lee@example.com",
          status: "활성",
          balance: 3500000,
          totalDeposit: 8000000,
          totalWithdraw: 4500000,
          transactionCount: 32,
          joinedAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
          lastLogin: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: "3",
          username: "user_park",
          name: "박민수",
          email: "park@example.com",
          status: "활성",
          balance: 7200000,
          totalDeposit: 15000000,
          totalWithdraw: 7800000,
          transactionCount: 58,
          joinedAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString(),
          lastLogin: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        },
        {
          id: "4",
          username: "user_choi",
          name: "최영수",
          email: "choi@example.com",
          status: "활성",
          balance: 2800000,
          totalDeposit: 5000000,
          totalWithdraw: 2200000,
          transactionCount: 21,
          joinedAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
          lastLogin: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        },
      ])

      // 더미 거래 내역
      setTransactions([
        {
          id: "1001",
          userId: "1",
          userName: "김철수",
          type: "바이너리옵션",
          symbol: "BTCUSD",
          tradeType: "매수",
          amount: 500000,
          profit: 250000,
          fee: 2500,
          status: "체결",
          entryPrice: 50000000,
          exitPrice: 52500000,
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          description: "비트코인 바이너리옵션",
        },
        {
          id: "1002",
          userId: "1",
          userName: "김철수",
          type: "가상화폐",
          symbol: "ETH",
          tradeType: "매수",
          amount: 1000000,
          profit: -150000,
          fee: 5000,
          status: "체결",
          entryPrice: 3500000,
          exitPrice: 3350000,
          leverage: 10,
          createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          description: "이더리움 거래",
        },
        {
          id: "1003",
          userId: "2",
          userName: "이영희",
          type: "해외주식",
          symbol: "AAPL",
          tradeType: "매수",
          amount: 2000000,
          profit: 400000,
          fee: 10000,
          status: "체결",
          entryPrice: 180,
          exitPrice: 216,
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          description: "애플 주식 거래",
        },
        {
          id: "1004",
          userId: "2",
          userName: "이영희",
          type: "외환거래",
          symbol: "EURUSD",
          tradeType: "매도",
          amount: 1500000,
          profit: 75000,
          fee: 7500,
          status: "체결",
          entryPrice: 1.08,
          exitPrice: 1.13,
          leverage: 50,
          createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          description: "유로/달러 외환 거래",
        },
        {
          id: "1005",
          userId: "3",
          userName: "박민수",
          type: "선물거래",
          symbol: "GOLD",
          tradeType: "매수",
          amount: 3000000,
          profit: 600000,
          fee: 15000,
          status: "체결",
          entryPrice: 2000,
          exitPrice: 2400,
          leverage: 20,
          createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          description: "금 선물 거래",
        },
        {
          id: "1006",
          userId: "3",
          userName: "박민수",
          type: "가상화폐",
          symbol: "BTC",
          tradeType: "매도",
          amount: 2500000,
          profit: -200000,
          fee: 12500,
          status: "체결",
          entryPrice: 51000000,
          exitPrice: 43000000,
          leverage: 5,
          createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
          description: "비트코인 숏 포지션",
        },
        {
          id: "1007",
          userId: "4",
          userName: "최영수",
          type: "바이너리옵션",
          symbol: "NASDAQ",
          tradeType: "매수",
          amount: 800000,
          profit: 320000,
          fee: 4000,
          status: "체결",
          entryPrice: 15000,
          exitPrice: 16800,
          createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
          description: "나스닥 지수 바이너리옵션",
        },
        {
          id: "1008",
          userId: "4",
          userName: "최영수",
          type: "해외주식",
          symbol: "TSLA",
          tradeType: "매수",
          amount: 1800000,
          profit: 180000,
          fee: 9000,
          status: "체결",
          entryPrice: 200,
          exitPrice: 220,
          createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
          description: "테슬라 주식 거래",
        },
      ])
      
      setIsLoading(false)
    }, 500)
  }

  const loadAllUsers = async (page: number = 1) => {
    // TODO: 백엔드 연결 - 임시로 더미 데이터 사용
    setIsLoadingAllUsers(true)
    setTimeout(() => {
      setAllUsers([
        {
          id: 1,
          username: 'user_kim01',
          email: 'kim01@example.com',
          is_active: true,
          role: 'USER',
          created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
          last_login_at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
          balance: 3500000,
        },
        {
          id: 2,
          username: 'user_lee02',
          email: 'lee02@example.com',
          is_active: true,
          role: 'USER',
          created_at: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
          last_login_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          balance: 5200000,
        },
        {
          id: 3,
          username: 'user_park03',
          email: 'park03@example.com',
          is_active: true,
          role: 'USER',
          created_at: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
          last_login_at: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
          balance: 1800000,
        },
        {
          id: 4,
          username: 'user_choi04',
          email: 'choi04@example.com',
          is_active: false,
          role: 'USER',
          created_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
          last_login_at: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
          balance: 750000,
        },
        {
          id: 5,
          username: 'user_jung05',
          email: 'jung05@example.com',
          is_active: true,
          role: 'USER',
          created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
          last_login_at: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
          balance: 4300000,
        },
      ])
      setTotalUsers(5)
      setCurrentPage(page)
      setIsLoadingAllUsers(false)
    }, 300)
  }

  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Topbar />
        <div className="flex-1 space-y-4 p-8 pt-6">
          <Skeleton className="h-8 w-64" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {[...Array(5)].map((_, i) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <Skeleton className="h-20 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!organization) {
    return (
      <div className="flex flex-col min-h-screen">
        <Topbar />
        <div className="flex-1 flex items-center justify-center">
          <Card className="w-full max-w-md">
            <CardContent className="flex flex-col items-center justify-center h-64">
              <Building2 className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-lg font-medium">조직을 찾을 수 없습니다</p>
              <Button className="mt-4" onClick={() => router.push('/')}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                대시보드로 돌아가기
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar />

      <div className="flex-1 space-y-4 p-8 pt-6">
        {/* 헤더 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" onClick={() => router.push('/')}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center space-x-4">
              {organization.logo_url ? (
                <img
                  src={organization.logo_url}
                  alt={organization.name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
              ) : (
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
              )}
              <div>
                <h2 className="text-3xl font-bold tracking-tight">{organization.name}</h2>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span>{organization.code}</span>
                  <span>•</span>
                  <Badge variant={organization.is_active ? 'default' : 'secondary'}>
                    {organization.is_active ? '활성' : '비활성'}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Edit className="mr-2 h-4 w-4" />
              수정
            </Button>
            <Button variant="outline">
              <Settings className="mr-2 h-4 w-4" />
              설정
            </Button>
          </div>
        </div>

        {/* 통계 카드 */}
        {statistics && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-muted-foreground">월간 거래액</p>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="text-2xl font-bold">
                  ₩{(statistics.monthly_transaction_amount || 0).toLocaleString('ko-KR')}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date().getMonth() + 1}월 1일 ~ 현재
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-muted-foreground">총 사용자</p>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="text-2xl font-bold">{statistics.total_users}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  활성: {statistics.active_users}명
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-muted-foreground">추천인</p>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="text-2xl font-bold">{statistics.total_referrers || 0}</div>
                <p className="text-xs text-muted-foreground mt-1">전체 추천인</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-muted-foreground">총 거래</p>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="text-2xl font-bold">
                  {statistics.total_transactions.toLocaleString('ko-KR')}
                </div>
                <p className="text-xs text-muted-foreground mt-1">전체 거래</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-muted-foreground">활성 프로모션</p>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="text-2xl font-bold">{statistics.active_promotions || 0}</div>
                <p className="text-xs text-muted-foreground mt-1">진행 중인 프로모션</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* 탭 콘텐츠 */}
        <Tabs
          defaultValue="overview"
          className="space-y-4"
          onValueChange={(value) => {
            if (value === 'users' && allUsers.length === 0) {
              loadAllUsers(1)
            }
          }}
        >
          <TabsList>
            <TabsTrigger value="overview">개요</TabsTrigger>
            <TabsTrigger value="users">사용자</TabsTrigger>
            <TabsTrigger value="transactions">거래 내역</TabsTrigger>
            <TabsTrigger value="settings">설정</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            {organization && <OverviewTab organization={organization} referrers={referrers} />}
          </TabsContent>

          <TabsContent value="users">
            <UsersTab
              allUsers={allUsers}
              isLoadingAllUsers={isLoadingAllUsers}
              totalUsers={totalUsers}
              currentPage={currentPage}
              onLoadUsers={loadAllUsers}
            />
          </TabsContent>

          <TabsContent value="transactions" className="space-y-4">
            <Tabs defaultValue="basic" className="space-y-4">
              <TabsList>
                <TabsTrigger value="basic">기본 거래 내역</TabsTrigger>
                <TabsTrigger value="total-daily-profit">일별 전회원 손익집계</TabsTrigger>
                <TabsTrigger value="member-daily-profit">회원일별손익</TabsTrigger>
                <TabsTrigger value="member-total-profit">회원별 총손익</TabsTrigger>
                <TabsTrigger value="member-transactions">회원 거래 내역</TabsTrigger>
                <TabsTrigger value="member-history">회원 활동 기록</TabsTrigger>
              </TabsList>

              <TabsContent value="basic">
                <TransactionsTab referrers={referrers} />
              </TabsContent>

              <TabsContent value="total-daily-profit">
                <TotalDailyProfitTab />
              </TabsContent>

              <TabsContent value="member-daily-profit">
                <MemberDailyProfitTab referrers={referrers} />
              </TabsContent>

              <TabsContent value="member-total-profit">
                <MemberTotalProfitTab referrers={referrers} />
              </TabsContent>

              <TabsContent value="member-transactions">
                <MemberTransactionsTab referrers={referrers} />
              </TabsContent>

              <TabsContent value="member-history">
                <MemberHistoryTab referrers={referrers} />
              </TabsContent>
            </Tabs>
          </TabsContent>

          <TabsContent value="settings">
            <SettingsTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
