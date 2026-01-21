"use client"

import { useState } from "react"
import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { DateRangePicker } from "@/components/date-range-picker"
import { format, subDays, startOfToday } from "date-fns"
import { ko } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { Search, TrendingUp, TrendingDown } from "lucide-react"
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

type DailyProfit = {
  id: string
  userId: string
  date: string
  totalTrades: number
  totalAmount: number
  totalProfit: number
  totalFee: number
  netProfit: number
  binaryOptionProfit: number
  cryptoProfit: number
  stockProfit: number
  futuresProfit: number
  forexProfit: number
}

// 더미 일별 손익 데이터
const dummyDailyProfits: DailyProfit[] = [
  {
    id: "DP-001",
    userId: "USER-001",
    date: "2026-01-19",
    totalTrades: 5,
    totalAmount: 1500000,
    totalProfit: 250000,
    totalFee: 45000,
    netProfit: 205000,
    binaryOptionProfit: 85000,
    cryptoProfit: -50000,
    stockProfit: 125000,
    futuresProfit: 90000,
    forexProfit: 0,
  },
  {
    id: "DP-002",
    userId: "USER-001",
    date: "2026-01-18",
    totalTrades: 3,
    totalAmount: 800000,
    totalProfit: -50000,
    totalFee: 24000,
    netProfit: -74000,
    binaryOptionProfit: 0,
    cryptoProfit: -30000,
    stockProfit: -20000,
    futuresProfit: 0,
    forexProfit: 0,
  },
  {
    id: "DP-003",
    userId: "USER-001",
    date: "2026-01-17",
    totalTrades: 4,
    totalAmount: 1200000,
    totalProfit: 180000,
    totalFee: 36000,
    netProfit: 144000,
    binaryOptionProfit: 50000,
    cryptoProfit: 0,
    stockProfit: 67500,
    futuresProfit: 62500,
    forexProfit: 0,
  },
  {
    id: "DP-004",
    userId: "USER-002",
    date: "2026-01-19",
    totalTrades: 3,
    totalAmount: 900000,
    totalProfit: 150000,
    totalFee: 27000,
    netProfit: 123000,
    binaryOptionProfit: 0,
    cryptoProfit: 0,
    stockProfit: 125000,
    futuresProfit: 0,
    forexProfit: 25000,
  },
  {
    id: "DP-005",
    userId: "USER-002",
    date: "2026-01-18",
    totalTrades: 2,
    totalAmount: 500000,
    totalProfit: 75000,
    totalFee: 15000,
    netProfit: 60000,
    binaryOptionProfit: 0,
    cryptoProfit: 0,
    stockProfit: 0,
    futuresProfit: 0,
    forexProfit: 75000,
  },
  {
    id: "DP-006",
    userId: "USER-003",
    date: "2026-01-19",
    totalTrades: 6,
    totalAmount: 2000000,
    totalProfit: 400000,
    totalFee: 60000,
    netProfit: 340000,
    binaryOptionProfit: 127500,
    cryptoProfit: 0,
    stockProfit: 0,
    futuresProfit: 200000,
    forexProfit: 72500,
  },
  {
    id: "DP-007",
    userId: "USER-005",
    date: "2026-01-19",
    totalTrades: 4,
    totalAmount: 1500000,
    totalProfit: 220000,
    totalFee: 45000,
    netProfit: 175000,
    binaryOptionProfit: 0,
    cryptoProfit: 150000,
    stockProfit: 0,
    futuresProfit: 70000,
    forexProfit: 0,
  },
  {
    id: "DP-008",
    userId: "USER-005",
    date: "2026-01-18",
    totalTrades: 5,
    totalAmount: 1800000,
    totalProfit: -100000,
    totalFee: 54000,
    netProfit: -154000,
    binaryOptionProfit: 0,
    cryptoProfit: -100000,
    stockProfit: 0,
    futuresProfit: 0,
    forexProfit: 0,
  },
]

type DailyProfitTabProps = {
  users: User[]
}

export function DailyProfitTab({ users }: DailyProfitTabProps) {
  const [selectedUser, setSelectedUser] = useState<string | null>(null)
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: subDays(startOfToday(), 18),
    to: startOfToday(),
  })
  const [displayedProfits, setDisplayedProfits] = useState<DailyProfit[]>([])

  const handleSearch = () => {
    if (!selectedUser) return

    let filtered = dummyDailyProfits.filter((profit) => profit.userId === selectedUser)

    if (dateRange?.from) {
      filtered = filtered.filter((profit) => {
        const profitDate = new Date(profit.date)
        const fromDate = new Date(dateRange.from!)
        const toDate = dateRange.to ? new Date(dateRange.to) : new Date(dateRange.from!)

        // 시간을 무시하고 날짜만 비교
        profitDate.setHours(0, 0, 0, 0)
        fromDate.setHours(0, 0, 0, 0)
        toDate.setHours(0, 0, 0, 0)

        return profitDate >= fromDate && profitDate <= toDate
      })
    }

    setDisplayedProfits(filtered)
  }

  const totalStats = displayedProfits.length > 0 ? {
    totalTrades: displayedProfits.reduce((sum, p) => sum + p.totalTrades, 0),
    totalAmount: displayedProfits.reduce((sum, p) => sum + p.totalAmount, 0),
    totalProfit: displayedProfits.reduce((sum, p) => sum + p.totalProfit, 0),
    totalFee: displayedProfits.reduce((sum, p) => sum + p.totalFee, 0),
    netProfit: displayedProfits.reduce((sum, p) => sum + p.netProfit, 0),
    binaryOptionProfit: displayedProfits.reduce((sum, p) => sum + p.binaryOptionProfit, 0),
    cryptoProfit: displayedProfits.reduce((sum, p) => sum + p.cryptoProfit, 0),
    stockProfit: displayedProfits.reduce((sum, p) => sum + p.stockProfit, 0),
    futuresProfit: displayedProfits.reduce((sum, p) => sum + p.futuresProfit, 0),
    forexProfit: displayedProfits.reduce((sum, p) => sum + p.forexProfit, 0),
  } : null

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

      {/* 오른쪽: 날짜 선택 및 손익 테이블 */}
      <div className="col-span-9 space-y-4">
        {selectedUser && (
          <Card>
            <CardHeader>
              <CardTitle>일별 손익 조회</CardTitle>
              <CardDescription>날짜 범위를 선택하고 조회 버튼을 클릭하세요</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <DateRangePicker
                  date={dateRange}
                  onDateChange={setDateRange}
                  width="w-[400px]"
                  placeholder="날짜 범위 선택"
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
          displayedProfits.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>회원 일별 손익</CardTitle>
                <CardDescription>
                  {users.find((u) => u.id === selectedUser)?.name}님의{" "}
                  {dateRange?.from && dateRange?.to
                    ? `${format(dateRange.from, "PPP", { locale: ko })} ~ ${format(dateRange.to, "PPP", { locale: ko })}`
                    : dateRange?.from
                      ? format(dateRange.from, "PPP", { locale: ko })
                      : "전체"}{" "}
                  일별 손익입니다
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse" style={{ tableLayout: 'fixed', minWidth: '1800px' }}>
                    <colgroup>
                      <col style={{ width: '15%' }} />
                      <col style={{ width: '10%' }} />
                      <col style={{ width: '15%' }} />
                      <col style={{ width: '15%' }} />
                      <col style={{ width: '15%' }} />
                      <col style={{ width: '15%' }} />
                      <col style={{ width: '8%' }} />
                      <col style={{ width: '8%' }} />
                      <col style={{ width: '8%' }} />
                      <col style={{ width: '8%' }} />
                      <col style={{ width: '8%' }} />
                    </colgroup>
                    <thead className="border-b">
                      <tr>
                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground text-sm sticky left-0 bg-background z-10">날짜</th>
                        <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground text-sm">거래 횟수</th>
                        <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground text-sm">거래 금액</th>
                        <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground text-sm">손익</th>
                        <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground text-sm">수수료</th>
                        <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground text-sm">순손익</th>
                        <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground text-sm bg-muted/70">바이너리 옵션</th>
                        <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground text-sm bg-muted/70">가상화폐 선물</th>
                        <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground text-sm bg-muted/70">해외주식</th>
                        <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground text-sm bg-muted/70">선물거래</th>
                        <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground text-sm bg-muted/70">Forex</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* 합계 행 */}
                      {totalStats && (
                        <tr className="border-b bg-muted/50 font-semibold">
                          <td className="p-4 align-middle text-sm sticky left-0 bg-muted z-10">합계</td>
                          <td className="p-4 align-middle text-right text-sm">{totalStats.totalTrades}건</td>
                          <td className="p-4 align-middle text-right text-sm whitespace-nowrap">₩{totalStats.totalAmount.toLocaleString()}</td>
                          <td
                            className={cn(
                              "p-4 align-middle text-right text-sm whitespace-nowrap",
                              totalStats.totalProfit > 0 ? "text-green-600" : "text-red-600"
                            )}
                          >
                            {totalStats.totalProfit > 0 ? "+" : ""}₩{totalStats.totalProfit.toLocaleString()}
                          </td>
                          <td className="p-4 align-middle text-right text-sm whitespace-nowrap">₩{totalStats.totalFee.toLocaleString()}</td>
                          <td
                            className={cn(
                              "p-4 align-middle text-right text-sm font-bold whitespace-nowrap",
                              totalStats.netProfit > 0 ? "text-green-600" : "text-red-600"
                            )}
                          >
                            {totalStats.netProfit > 0 ? "+" : ""}₩{totalStats.netProfit.toLocaleString()}
                          </td>
                          <td className="p-4 align-middle text-right text-sm bg-muted/70 whitespace-nowrap">
                            {totalStats.binaryOptionProfit > 0 ? "+" : ""}₩{totalStats.binaryOptionProfit.toLocaleString()}
                          </td>
                          <td className="p-4 align-middle text-right text-sm bg-muted/70 whitespace-nowrap">
                            {totalStats.cryptoProfit > 0 ? "+" : ""}₩{totalStats.cryptoProfit.toLocaleString()}
                          </td>
                          <td className="p-4 align-middle text-right text-sm bg-muted/70 whitespace-nowrap">
                            {totalStats.stockProfit > 0 ? "+" : ""}₩{totalStats.stockProfit.toLocaleString()}
                          </td>
                          <td className="p-4 align-middle text-right text-sm bg-muted/70 whitespace-nowrap">
                            {totalStats.futuresProfit > 0 ? "+" : ""}₩{totalStats.futuresProfit.toLocaleString()}
                          </td>
                          <td className="p-4 align-middle text-right text-sm bg-muted/70 whitespace-nowrap">
                            {totalStats.forexProfit > 0 ? "+" : ""}₩{totalStats.forexProfit.toLocaleString()}
                          </td>
                        </tr>
                      )}

                      {/* 일별 데이터 */}
                      {displayedProfits.map((profit) => (
                        <tr key={profit.id} className="border-b transition-colors hover:bg-muted/50">
                          <td className="p-4 align-middle text-sm font-medium whitespace-nowrap sticky left-0 bg-background z-10">
                            {new Date(profit.date).toLocaleDateString("ko-KR")}
                          </td>
                          <td className="p-4 align-middle text-right text-sm">
                            <Badge variant="outline">{profit.totalTrades}건</Badge>
                          </td>
                          <td className="p-4 align-middle text-right text-sm font-semibold whitespace-nowrap">
                            ₩{profit.totalAmount.toLocaleString()}
                          </td>
                          <td
                            className={cn(
                              "p-4 align-middle text-right text-sm font-semibold whitespace-nowrap",
                              profit.totalProfit > 0 ? "text-green-600" : "text-red-600"
                            )}
                          >
                            <span className="inline-flex items-center gap-1">
                              {profit.totalProfit > 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                              {profit.totalProfit > 0 ? "+" : ""}₩{profit.totalProfit.toLocaleString()}
                            </span>
                          </td>
                          <td className="p-4 align-middle text-right text-sm text-muted-foreground whitespace-nowrap">
                            ₩{profit.totalFee.toLocaleString()}
                          </td>
                          <td
                            className={cn(
                              "p-4 align-middle text-right text-sm font-bold whitespace-nowrap",
                              profit.netProfit > 0 ? "text-green-600" : "text-red-600"
                            )}
                          >
                            {profit.netProfit > 0 ? "+" : ""}₩{profit.netProfit.toLocaleString()}
                          </td>
                          <td className="p-4 align-middle text-right text-sm bg-muted/70 whitespace-nowrap">
                            {profit.binaryOptionProfit !== 0 ? (
                              <span className={profit.binaryOptionProfit > 0 ? "text-green-600" : "text-red-600"}>
                                {profit.binaryOptionProfit > 0 ? "+" : ""}₩{profit.binaryOptionProfit.toLocaleString()}
                              </span>
                            ) : (
                              "-"
                            )}
                          </td>
                          <td className="p-4 align-middle text-right text-sm bg-muted/70 whitespace-nowrap">
                            {profit.cryptoProfit !== 0 ? (
                              <span className={profit.cryptoProfit > 0 ? "text-green-600" : "text-red-600"}>
                                {profit.cryptoProfit > 0 ? "+" : ""}₩{profit.cryptoProfit.toLocaleString()}
                              </span>
                            ) : (
                              "-"
                            )}
                          </td>
                          <td className="p-4 align-middle text-right text-sm bg-muted/70 whitespace-nowrap">
                            {profit.stockProfit !== 0 ? (
                              <span className={profit.stockProfit > 0 ? "text-green-600" : "text-red-600"}>
                                {profit.stockProfit > 0 ? "+" : ""}₩{profit.stockProfit.toLocaleString()}
                              </span>
                            ) : (
                              "-"
                            )}
                          </td>
                          <td className="p-4 align-middle text-right text-sm bg-muted/70 whitespace-nowrap">
                            {profit.futuresProfit !== 0 ? (
                              <span className={profit.futuresProfit > 0 ? "text-green-600" : "text-red-600"}>
                                {profit.futuresProfit > 0 ? "+" : ""}₩{profit.futuresProfit.toLocaleString()}
                              </span>
                            ) : (
                              "-"
                            )}
                          </td>
                          <td className="p-4 align-middle text-right text-sm bg-muted/70 whitespace-nowrap">
                            {profit.forexProfit !== 0 ? (
                              <span className={profit.forexProfit > 0 ? "text-green-600" : "text-red-600"}>
                                {profit.forexProfit > 0 ? "+" : ""}₩{profit.forexProfit.toLocaleString()}
                              </span>
                            ) : (
                              "-"
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="py-12">
                <div className="text-center text-muted-foreground">
                  <TrendingUp className="mx-auto h-12 w-12 mb-4 opacity-50" />
                  <p>손익 데이터가 없습니다</p>
                  <p className="text-sm mt-2">날짜 범위를 선택하고 조회 버튼을 클릭하세요</p>
                </div>
              </CardContent>
            </Card>
          )
        ) : (
          <Card>
            <CardContent className="py-12">
              <div className="text-center text-muted-foreground">
                <TrendingUp className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>회원을 선택하여 일별 손익을 확인하세요</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
