"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Topbar } from "@/components/topbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Mail, Building2, Hash, Users, DollarSign, TrendingUp, Edit } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MemberInfoTab } from "./components/member-info-tab"
import { MemberTransactionsTab } from "./components/member-transactions-tab"
import { MemberHistoryTab } from "./components/member-history-tab"
import { DailyProfitTab } from "./components/daily-profit-tab"
import { TotalDailyProfitTab } from "./components/total-daily-profit-tab"
import { MemberTotalProfitTab } from "./components/member-total-profit-tab"
import type { User, Transaction, Referrer } from "./types"

// 더미 추천인 데이터
const dummyReferrer: Referrer = {
  id: "REF-001",
  name: "추천인1",
  email: "referrer1@example.com",
  organizationId: "ORG-001",
  organizationName: "업체명1",
  referralCode: "REF1A2B3C",
  status: "활성",
  avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
  totalUsers: 45,
  totalRevenue: 12500000,
  commissionRate: 5,
  binaryOptionFee: 3.5,
  cryptoFee: 2.0,
  stockFee: 1.5,
  futuresFee: 2.5,
  forexFee: 2.0,
  createdAt: "2023-12-01",
}

// 더미 회원 데이터
const dummyUsers: User[] = [
  {
    id: "USER-001",
    username: "user001",
    name: "사용자1",
    email: "user1@example.com",
    status: "활성",
    balance: 1500000,
    totalDeposit: 5000000,
    totalWithdraw: 3500000,
    transactionCount: 24,
    joinedAt: "2024-01-15",
    lastLogin: "2026-01-19",
  },
  {
    id: "USER-002",
    username: "user002",
    name: "사용자2",
    email: "user2@example.com",
    status: "활성",
    balance: 850000,
    totalDeposit: 3000000,
    totalWithdraw: 2150000,
    transactionCount: 18,
    joinedAt: "2024-02-10",
    lastLogin: "2026-01-18",
  },
  {
    id: "USER-003",
    username: "user003",
    name: "사용자3",
    email: "user3@example.com",
    status: "활성",
    balance: 2300000,
    totalDeposit: 8000000,
    totalWithdraw: 5700000,
    transactionCount: 35,
    joinedAt: "2024-01-20",
    lastLogin: "2026-01-19",
  },
  {
    id: "USER-004",
    username: "user004",
    name: "사용자4",
    email: "user4@example.com",
    status: "비활성",
    balance: 150000,
    totalDeposit: 1000000,
    totalWithdraw: 850000,
    transactionCount: 8,
    joinedAt: "2024-03-05",
    lastLogin: "2025-12-20",
  },
  {
    id: "USER-005",
    username: "user005",
    name: "사용자5",
    email: "user5@example.com",
    status: "활성",
    balance: 3200000,
    totalDeposit: 12000000,
    totalWithdraw: 8800000,
    transactionCount: 52,
    joinedAt: "2023-12-15",
    lastLogin: "2026-01-19",
  },
]

// 더미 거래 내역 데이터
const dummyTransactions: Transaction[] = [
  {
    id: "TXN-001",
    userId: "USER-001",
    userName: "사용자1",
    type: "바이너리옵션",
    symbol: "EUR/USD",
    tradeType: "매수",
    amount: 100000,
    profit: 85000,
    fee: 3500,
    status: "체결",
    entryPrice: 1.0850,
    exitPrice: 1.0920,
    createdAt: "2026-01-19 14:30:00",
    description: "EUR/USD 상승 예측",
  },
  {
    id: "TXN-002",
    userId: "USER-001",
    userName: "사용자1",
    type: "가상화폐",
    symbol: "BTC/USDT",
    tradeType: "매수",
    amount: 500000,
    profit: -50000,
    fee: 10000,
    status: "체결",
    entryPrice: 42000,
    exitPrice: 41500,
    leverage: 5,
    createdAt: "2026-01-19 13:15:00",
    description: "Bitcoin 매수",
  },
  {
    id: "TXN-003",
    userId: "USER-002",
    userName: "사용자2",
    type: "해외주식",
    symbol: "TSLA",
    tradeType: "매도",
    amount: 250000,
    profit: 125000,
    fee: 3000,
    status: "체결",
    entryPrice: 185.50,
    exitPrice: 195.20,
    createdAt: "2026-01-19 12:00:00",
    description: "Tesla 주식 매도",
  },
  {
    id: "TXN-004",
    userId: "USER-003",
    userName: "사용자3",
    type: "선물거래",
    symbol: "GOLD",
    tradeType: "매수",
    amount: 800000,
    profit: 200000,
    fee: 20000,
    status: "체결",
    entryPrice: 2040.50,
    exitPrice: 2080.20,
    leverage: 10,
    createdAt: "2026-01-19 11:45:00",
    description: "금 선물 매수",
  },
  {
    id: "TXN-005",
    userId: "USER-002",
    userName: "사용자2",
    type: "외환거래",
    symbol: "USD/JPY",
    tradeType: "매도",
    amount: 300000,
    profit: -30000,
    fee: 6000,
    status: "체결",
    entryPrice: 148.50,
    exitPrice: 149.00,
    leverage: 20,
    createdAt: "2026-01-19 10:30:00",
    description: "USD/JPY 매도",
  },
  {
    id: "TXN-006",
    userId: "USER-003",
    userName: "사용자3",
    type: "바이너리옵션",
    symbol: "GBP/USD",
    tradeType: "매수",
    amount: 150000,
    profit: 127500,
    fee: 5250,
    status: "체결",
    entryPrice: 1.2650,
    exitPrice: 1.2580,
    createdAt: "2026-01-18 16:20:00",
    description: "GBP/USD 하락 예측",
  },
  {
    id: "TXN-007",
    userId: "USER-005",
    userName: "사용자5",
    type: "가상화폐",
    symbol: "ETH/USDT",
    tradeType: "매수",
    amount: 1000000,
    profit: 150000,
    fee: 20000,
    status: "체결",
    entryPrice: 2200,
    exitPrice: 2350,
    leverage: 3,
    createdAt: "2026-01-18 15:00:00",
    description: "Ethereum 매수",
  },
  {
    id: "TXN-008",
    userId: "USER-001",
    userName: "사용자1",
    type: "해외주식",
    symbol: "AAPL",
    tradeType: "매수",
    amount: 450000,
    profit: 67500,
    fee: 5400,
    status: "체결",
    entryPrice: 175.30,
    exitPrice: 180.50,
    createdAt: "2026-01-17 14:00:00",
    description: "Apple 주식 매수",
  },
]

export default function ReferrerDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [users] = useState<User[]>(dummyUsers)
  const [isEditing, setIsEditing] = useState(false)
  const [editedReferrer, setEditedReferrer] = useState(dummyReferrer)

  const referrer = isEditing ? editedReferrer : dummyReferrer

  const handleSave = () => {
    // TODO: API 호출하여 저장
    console.log("저장:", editedReferrer)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditedReferrer(dummyReferrer)
    setIsEditing(false)
  }

  const stats = {
    totalUsers: users.length,
    activeUsers: users.filter((u) => u.status === "활성").length,
    totalBalance: users.reduce((sum, u) => sum + u.balance, 0),
    totalDeposit: users.reduce((sum, u) => sum + u.totalDeposit, 0),
    totalWithdraw: users.reduce((sum, u) => sum + u.totalWithdraw, 0),
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar />

      <div className="flex-1 p-6 space-y-6">
        {/* 헤더 */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.push("/referrer-management")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight">추천인 상세 정보</h1>
            <p className="text-muted-foreground">추천인의 상세 정보 및 관련 회원을 관리합니다</p>
          </div>
          {!isEditing ? (
            <Button variant="outline" onClick={() => setIsEditing(true)}>
              <Edit className="mr-2 h-4 w-4" />
              추천인 수정
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleCancel}>
                취소
              </Button>
              <Button onClick={handleSave}>
                저장
              </Button>
            </div>
          )}
        </div>

        {/* 추천인 정보 카드 */}
        <Card>
          <CardHeader>
            <CardTitle>추천인 정보</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-start gap-6">
              <Avatar className="h-24 w-24">
                <AvatarImage src={referrer.avatar} className="object-cover" />
                <AvatarFallback>
                  {referrer.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <Label className="text-muted-foreground">이름</Label>
                  {isEditing ? (
                    <Input
                      value={editedReferrer.name}
                      onChange={(e) => setEditedReferrer({ ...editedReferrer, name: e.target.value })}
                      className="mt-1"
                    />
                  ) : (
                    <p className="font-semibold text-lg">{referrer.name}</p>
                  )}
                </div>
                <div>
                  <Label className="text-muted-foreground">상태</Label>
                  {isEditing ? (
                    <Select
                      value={editedReferrer.status}
                      onValueChange={(value: "활성" | "비활성" | "대기") =>
                        setEditedReferrer({ ...editedReferrer, status: value })
                      }
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="활성">활성</SelectItem>
                        <SelectItem value="비활성">비활성</SelectItem>
                        <SelectItem value="대기">대기</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="mt-1">
                      <Badge className="bg-green-100 text-green-800">{referrer.status}</Badge>
                    </div>
                  )}
                </div>
                <div>
                  <Label className="text-muted-foreground">가입일</Label>
                  <p className="font-medium">{new Date(referrer.createdAt).toLocaleDateString("ko-KR")}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">이메일</Label>
                  {isEditing ? (
                    <Input
                      type="email"
                      value={editedReferrer.email}
                      onChange={(e) => setEditedReferrer({ ...editedReferrer, email: e.target.value })}
                      className="mt-1"
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <p className="font-medium">{referrer.email}</p>
                    </div>
                  )}
                </div>
                <div>
                  <Label className="text-muted-foreground">업체 코드</Label>
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <p className="font-mono font-semibold">{referrer.organizationId}</p>
                  </div>
                </div>
                <div>
                  <Label className="text-muted-foreground">레퍼럴 코드</Label>
                  {isEditing ? (
                    <Input
                      value={editedReferrer.referralCode}
                      onChange={(e) => setEditedReferrer({ ...editedReferrer, referralCode: e.target.value })}
                      className="mt-1 font-mono"
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <Hash className="h-4 w-4 text-muted-foreground" />
                      <p className="font-mono font-semibold">{referrer.referralCode}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 수수료율 */}
            <div className="mt-6 pt-6 border-t">
              <Label className="text-base font-semibold mb-3 block">수수료율</Label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div>
                  <Label className="text-muted-foreground text-xs">바이너리 옵션</Label>
                  {isEditing ? (
                    <Input
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      value={editedReferrer.binaryOptionFee}
                      onChange={(e) =>
                        setEditedReferrer({ ...editedReferrer, binaryOptionFee: parseFloat(e.target.value) || 0 })
                      }
                      className="mt-1"
                    />
                  ) : (
                    <p className="font-semibold">{referrer.binaryOptionFee}%</p>
                  )}
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs">가상화폐</Label>
                  {isEditing ? (
                    <Input
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      value={editedReferrer.cryptoFee}
                      onChange={(e) =>
                        setEditedReferrer({ ...editedReferrer, cryptoFee: parseFloat(e.target.value) || 0 })
                      }
                      className="mt-1"
                    />
                  ) : (
                    <p className="font-semibold">{referrer.cryptoFee}%</p>
                  )}
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs">해외 주식</Label>
                  {isEditing ? (
                    <Input
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      value={editedReferrer.stockFee}
                      onChange={(e) =>
                        setEditedReferrer({ ...editedReferrer, stockFee: parseFloat(e.target.value) || 0 })
                      }
                      className="mt-1"
                    />
                  ) : (
                    <p className="font-semibold">{referrer.stockFee}%</p>
                  )}
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs">선물 거래</Label>
                  {isEditing ? (
                    <Input
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      value={editedReferrer.futuresFee}
                      onChange={(e) =>
                        setEditedReferrer({ ...editedReferrer, futuresFee: parseFloat(e.target.value) || 0 })
                      }
                      className="mt-1"
                    />
                  ) : (
                    <p className="font-semibold">{referrer.futuresFee}%</p>
                  )}
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs">외환 거래</Label>
                  {isEditing ? (
                    <Input
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      value={editedReferrer.forexFee}
                      onChange={(e) =>
                        setEditedReferrer({ ...editedReferrer, forexFee: parseFloat(e.target.value) || 0 })
                      }
                      className="mt-1"
                    />
                  ) : (
                    <p className="font-semibold">{referrer.forexFee}%</p>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 통계 카드 */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">총 회원</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers}명</div>
              <p className="text-xs text-muted-foreground">활성: {stats.activeUsers}명</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">총 잔액</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₩{stats.totalBalance.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">현재 보유</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">총 입금액</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₩{stats.totalDeposit.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">누적 입금</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">총 출금액</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₩{stats.totalWithdraw.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">누적 출금</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">순 거래액</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                ₩{(stats.totalDeposit - stats.totalWithdraw).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">입금 - 출금</p>
            </CardContent>
          </Card>
        </div>

        {/* 메인 탭과 서브탭 */}
        <Tabs defaultValue="members" className="space-y-4">
          <TabsList>
            <TabsTrigger value="members">회원 관리</TabsTrigger>
            <TabsTrigger value="transactions">거래 관리</TabsTrigger>
          </TabsList>

          {/* 회원 관리 메인 탭 */}
          <TabsContent value="members" className="space-y-4">
            <Tabs defaultValue="member-info" className="space-y-4">
              <TabsList>
                <TabsTrigger value="member-info">회원 정보</TabsTrigger>
                <TabsTrigger value="member-transactions">회원 거래 내역</TabsTrigger>
                <TabsTrigger value="member-history">회원 기록</TabsTrigger>
              </TabsList>

              {/* 회원 정보 서브탭 */}
              <TabsContent value="member-info" className="space-y-4">
                <MemberInfoTab users={users} />
              </TabsContent>

              {/* 회원 거래 내역 서브탭 */}
              <TabsContent value="member-transactions" className="space-y-4">
                <MemberTransactionsTab users={users} transactions={dummyTransactions} />
              </TabsContent>

              {/* 회원 기록 서브탭 */}
              <TabsContent value="member-history" className="space-y-4">
                <MemberHistoryTab users={users} />
              </TabsContent>
            </Tabs>
          </TabsContent>

          {/* 거래 관리 메인 탭 */}
          <TabsContent value="transactions" className="space-y-4">
            <Tabs defaultValue="daily-profit" className="space-y-4">
              <TabsList>
                <TabsTrigger value="daily-profit">회원일별손익</TabsTrigger>
                <TabsTrigger value="total-daily-profit">일별 전회원 손익집계</TabsTrigger>
                <TabsTrigger value="member-total-profit">회원별 총손익</TabsTrigger>
              </TabsList>

              {/* 회원일별손익 서브탭 */}
              <TabsContent value="daily-profit" className="space-y-4">
                <DailyProfitTab users={users} />
              </TabsContent>

              {/* 일별 전회원 손익집계 서브탭 */}
              <TabsContent value="total-daily-profit" className="space-y-4">
                <TotalDailyProfitTab />
              </TabsContent>

              {/* 회원별 총손익 서브탭 */}
              <TabsContent value="member-total-profit" className="space-y-4">
                <MemberTotalProfitTab users={users} />
              </TabsContent>
            </Tabs>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
