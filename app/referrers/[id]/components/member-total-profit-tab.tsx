"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { DateRangePicker } from "@/components/date-range-picker"
import { format, subDays, startOfToday } from "date-fns"
import { ko } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { Search, TrendingUp } from "lucide-react"
import type { DateRange } from "react-day-picker"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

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

type MemberTotalProfit = {
  id: string
  userId: string
  userName: string
  totalTrades: number
  totalAmount: number
  totalProfit: number
  totalFee: number
  netProfit: number
  winRate: number
  avgProfit: number
  binaryOptionProfit: number
  cryptoProfit: number
  stockProfit: number
  futuresProfit: number
  forexProfit: number
}

// 더미 회원별 총손익 데이터
const dummyMemberTotalProfits: MemberTotalProfit[] = [
  {
    id: "MTP-001",
    userId: "USER-001",
    userName: "사용자1",
    totalTrades: 12,
    totalAmount: 3500000,
    totalProfit: 380000,
    totalFee: 105000,
    netProfit: 275000,
    winRate: 66.7,
    avgProfit: 31667,
    binaryOptionProfit: 135000,
    cryptoProfit: -80000,
    stockProfit: 172500,
    futuresProfit: 152500,
    forexProfit: 0,
  },
  {
    id: "MTP-002",
    userId: "USER-002",
    userName: "사용자2",
    totalTrades: 5,
    totalAmount: 1400000,
    totalProfit: 225000,
    totalFee: 42000,
    netProfit: 183000,
    winRate: 80.0,
    avgProfit: 45000,
    binaryOptionProfit: 0,
    cryptoProfit: 100000,
    stockProfit: 75000,
    futuresProfit: 50000,
    forexProfit: 0,
  },
  {
    id: "MTP-003",
    userId: "USER-003",
    userName: "사용자3",
    totalTrades: 6,
    totalAmount: 2000000,
    totalProfit: 400000,
    totalFee: 60000,
    netProfit: 340000,
    winRate: 100.0,
    avgProfit: 66667,
    binaryOptionProfit: 50000,
    cryptoProfit: 150000,
    stockProfit: 100000,
    futuresProfit: 100000,
    forexProfit: 0,
  },
  {
    id: "MTP-004",
    userId: "USER-004",
    userName: "사용자4",
    totalTrades: 3,
    totalAmount: 600000,
    totalProfit: -80000,
    totalFee: 18000,
    netProfit: -98000,
    winRate: 33.3,
    avgProfit: -26667,
    binaryOptionProfit: 0,
    cryptoProfit: -120000,
    stockProfit: 0,
    futuresProfit: 40000,
    forexProfit: 0,
  },
  {
    id: "MTP-005",
    userId: "USER-005",
    userName: "사용자5",
    totalTrades: 9,
    totalAmount: 3300000,
    totalProfit: 120000,
    totalFee: 99000,
    netProfit: 21000,
    winRate: 55.6,
    avgProfit: 13333,
    binaryOptionProfit: 60000,
    cryptoProfit: 0,
    stockProfit: 30000,
    futuresProfit: 30000,
    forexProfit: 0,
  },
]

type MemberTotalProfitTabProps = {
  users: User[]
}

export function MemberTotalProfitTab({ users }: MemberTotalProfitTabProps) {
  const [selectedUser, setSelectedUser] = useState<string | null>(null)
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: subDays(startOfToday(), 18),
    to: startOfToday(),
  })
  const [displayedProfit, setDisplayedProfit] = useState<MemberTotalProfit | null>(null)

  const handleSearch = () => {
    if (!selectedUser) return

    const profit = dummyMemberTotalProfits.find((p) => p.userId === selectedUser)
    setDisplayedProfit(profit || null)
  }

  return (
    <div className="grid grid-cols-12 gap-6">
      {/* 왼쪽: 회원 리스트 */}
      <Card className="col-span-3">
        <CardHeader>
          <CardTitle>회원 목록</CardTitle>
          <CardDescription>회원을 선택하세요</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="max-h-[600px] overflow-y-auto">
            {users.map((user) => (
              <button
                key={user.id}
                onClick={() => setSelectedUser(user.id)}
                className={cn(
                  "w-full px-6 py-4 text-left border-b hover:bg-muted/50 transition-colors",
                  selectedUser === user.id && "bg-primary/10 border-l-4 border-l-primary"
                )}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{user.name}</div>
                    <div className="text-sm text-muted-foreground font-mono truncate">{user.username}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 오른쪽: 날짜 선택 및 총손익 */}
      <div className="col-span-9 space-y-4">
        {selectedUser && (
          <Card>
            <CardHeader>
              <CardTitle>총손익 조회</CardTitle>
              <CardDescription>날짜 범위를 선택하고 조회 버튼을 클릭하세요</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <DateRangePicker
                  date={dateRange}
                  onDateChange={setDateRange}
                  width="w-[400px]"
                  placeholder="날짜 범위 선택 (전체 기간)"
                />
                <Button onClick={handleSearch}>
                  <Search className="mr-2 h-4 w-4" />
                  조회
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {selectedUser ? (
          displayedProfit ? (
            <Card>
              <CardHeader>
                <CardTitle>회원별 총손익</CardTitle>
                <CardDescription>
                  {users.find((u) => u.id === selectedUser)?.name}님의{" "}
                  {dateRange?.from && dateRange?.to
                    ? `${format(dateRange.from, "PPP", { locale: ko })} ~ ${format(dateRange.to, "PPP", { locale: ko })}`
                    : "전체 기간"}{" "}
                  총손익입니다
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* 요약 카드 */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">총 거래 횟수</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{displayedProfit.totalTrades}건</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">승률</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-blue-600">{displayedProfit.winRate}%</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">평균 손익</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div
                        className={cn(
                          "text-2xl font-bold",
                          displayedProfit.avgProfit > 0 ? "text-green-600" : "text-red-600"
                        )}
                      >
                        {displayedProfit.avgProfit > 0 ? "+" : ""}₩{displayedProfit.avgProfit.toLocaleString()}
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">순손익</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div
                        className={cn(
                          "text-2xl font-bold",
                          displayedProfit.netProfit > 0 ? "text-green-600" : "text-red-600"
                        )}
                      >
                        {displayedProfit.netProfit > 0 ? "+" : ""}₩{displayedProfit.netProfit.toLocaleString()}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* 상세 테이블 */}
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>항목</TableHead>
                      <TableHead className="text-right">금액</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">총 거래 금액</TableCell>
                      <TableCell className="text-right font-semibold">
                        ₩{displayedProfit.totalAmount.toLocaleString()}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">총 손익</TableCell>
                      <TableCell
                        className={cn(
                          "text-right font-semibold",
                          displayedProfit.totalProfit > 0 ? "text-green-600" : "text-red-600"
                        )}
                      >
                        {displayedProfit.totalProfit > 0 ? "+" : ""}₩{displayedProfit.totalProfit.toLocaleString()}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">총 수수료</TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        ₩{displayedProfit.totalFee.toLocaleString()}
                      </TableCell>
                    </TableRow>
                    <TableRow className="bg-muted/50">
                      <TableCell className="font-bold">순손익 (손익 - 수수료)</TableCell>
                      <TableCell
                        className={cn(
                          "text-right font-bold text-lg",
                          displayedProfit.netProfit > 0 ? "text-green-600" : "text-red-600"
                        )}
                      >
                        {displayedProfit.netProfit > 0 ? "+" : ""}₩{displayedProfit.netProfit.toLocaleString()}
                      </TableCell>
                    </TableRow>
                    {/* 종목별 손익 */}
                    <TableRow className="bg-muted/70">
                      <TableCell className="font-medium text-sm">바이너리 옵션</TableCell>
                      <TableCell
                        className={cn(
                          "text-right text-sm",
                          displayedProfit.binaryOptionProfit > 0 ? "text-green-600" : displayedProfit.binaryOptionProfit < 0 ? "text-red-600" : "text-muted-foreground"
                        )}
                      >
                        {displayedProfit.binaryOptionProfit !== 0 ? (
                          <>
                            {displayedProfit.binaryOptionProfit > 0 ? "+" : ""}₩{displayedProfit.binaryOptionProfit.toLocaleString()}
                          </>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                    </TableRow>
                    <TableRow className="bg-muted/70">
                      <TableCell className="font-medium text-sm">가상화폐 선물</TableCell>
                      <TableCell
                        className={cn(
                          "text-right text-sm",
                          displayedProfit.cryptoProfit > 0 ? "text-green-600" : displayedProfit.cryptoProfit < 0 ? "text-red-600" : "text-muted-foreground"
                        )}
                      >
                        {displayedProfit.cryptoProfit !== 0 ? (
                          <>
                            {displayedProfit.cryptoProfit > 0 ? "+" : ""}₩{displayedProfit.cryptoProfit.toLocaleString()}
                          </>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                    </TableRow>
                    <TableRow className="bg-muted/70">
                      <TableCell className="font-medium text-sm">해외주식</TableCell>
                      <TableCell
                        className={cn(
                          "text-right text-sm",
                          displayedProfit.stockProfit > 0 ? "text-green-600" : displayedProfit.stockProfit < 0 ? "text-red-600" : "text-muted-foreground"
                        )}
                      >
                        {displayedProfit.stockProfit !== 0 ? (
                          <>
                            {displayedProfit.stockProfit > 0 ? "+" : ""}₩{displayedProfit.stockProfit.toLocaleString()}
                          </>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                    </TableRow>
                    <TableRow className="bg-muted/70">
                      <TableCell className="font-medium text-sm">선물거래</TableCell>
                      <TableCell
                        className={cn(
                          "text-right text-sm",
                          displayedProfit.futuresProfit > 0 ? "text-green-600" : displayedProfit.futuresProfit < 0 ? "text-red-600" : "text-muted-foreground"
                        )}
                      >
                        {displayedProfit.futuresProfit !== 0 ? (
                          <>
                            {displayedProfit.futuresProfit > 0 ? "+" : ""}₩{displayedProfit.futuresProfit.toLocaleString()}
                          </>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                    </TableRow>
                    <TableRow className="bg-muted/70">
                      <TableCell className="font-medium text-sm">Forex 거래</TableCell>
                      <TableCell
                        className={cn(
                          "text-right text-sm",
                          displayedProfit.forexProfit > 0 ? "text-green-600" : displayedProfit.forexProfit < 0 ? "text-red-600" : "text-muted-foreground"
                        )}
                      >
                        {displayedProfit.forexProfit !== 0 ? (
                          <>
                            {displayedProfit.forexProfit > 0 ? "+" : ""}₩{displayedProfit.forexProfit.toLocaleString()}
                          </>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="py-12">
                <div className="text-center text-muted-foreground">
                  <TrendingUp className="mx-auto h-12 w-12 mb-4 opacity-50" />
                  <p>손익 데이터가 없습니다</p>
                  <p className="text-sm mt-2">조회 버튼을 클릭하세요</p>
                </div>
              </CardContent>
            </Card>
          )
        ) : (
          <Card>
            <CardContent className="py-12">
              <div className="text-center text-muted-foreground">
                <TrendingUp className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>회원을 선택하여 총손익을 확인하세요</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
