"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DateRangePicker } from "@/components/date-range-picker"
import { format, subDays, startOfToday } from "date-fns"
import { ko } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { Search, TrendingUp, TrendingDown } from "lucide-react"
import type { DateRange } from "react-day-picker"
import { ReferrerList } from "../shared/referrer-list"
import { MemberList } from "../shared/member-list"
import type { Referrer, User, MemberTotalProfit } from "../shared/types"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

// 더미 회원별 총손익 데이터
const dummyMemberTotalProfits: MemberTotalProfit[] = [
  {
    id: "MTP-001",
    userId: "1",
    userName: "김철수",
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
    userId: "2",
    userName: "이영희",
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
    userId: "3",
    userName: "박민수",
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
]

// 더미 회원 데이터 (추천인별)
const getMembersForReferrer = (referrerId: number): User[] => {
  const allMembers: Record<number, User[]> = {
    1: [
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
    ],
    2: [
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
    ],
  }
  return allMembers[referrerId] || []
}

type MemberTotalProfitTabProps = {
  referrers: Referrer[]
}

export function MemberTotalProfitTab({ referrers }: MemberTotalProfitTabProps) {
  const [selectedReferrerId, setSelectedReferrerId] = useState<number | null>(null)
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null)
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: subDays(startOfToday(), 18),
    to: startOfToday(),
  })
  const [displayedProfits, setDisplayedProfits] = useState<MemberTotalProfit[]>([])

  const members = selectedReferrerId ? getMembersForReferrer(selectedReferrerId) : []

  const handleReferrerSelect = (referrerId: number) => {
    setSelectedReferrerId(referrerId)
    setSelectedMemberId(null)
    setDisplayedProfits([])
  }

  const handleMemberSelect = (memberId: string) => {
    setSelectedMemberId(memberId)
    setDisplayedProfits([])
  }

  const handleSearch = () => {
    if (!selectedMemberId || !dateRange?.from) return

    // 실제로는 API를 통해 날짜 범위에 맞는 데이터를 가져와야 함
    const filtered = dummyMemberTotalProfits.filter((profit) => profit.userId === selectedMemberId)
    setDisplayedProfits(filtered)
  }

  return (
    <div className="grid grid-cols-12 gap-6">
      {/* 왼쪽: 추천인 목록 */}
      <ReferrerList
        referrers={referrers}
        selectedReferrerId={selectedReferrerId}
        onSelectReferrer={handleReferrerSelect}
      />

      {/* 중간: 회원 목록 */}
      {selectedReferrerId && (
        <MemberList
          members={members}
          selectedMemberId={selectedMemberId}
          onSelectMember={handleMemberSelect}
        />
      )}

      {/* 오른쪽: 날짜 선택 및 총손익 테이블 */}
      <div className={cn("space-y-4", selectedReferrerId ? "col-span-8" : "col-span-10")}>
        {selectedMemberId && (
          <Card>
            <CardHeader>
              <CardTitle>회원별 총손익 조회</CardTitle>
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
                <Button onClick={handleSearch} disabled={!dateRange?.from}>
                  <Search className="mr-2 h-4 w-4" />
                  조회
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {selectedMemberId ? (
          displayedProfits.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>회원별 총손익</CardTitle>
                <CardDescription>
                  {members.find((m) => m.id === selectedMemberId)?.name}님의{" "}
                  {dateRange?.from && dateRange?.to
                    ? `${format(dateRange.from, "PPP", { locale: ko })} ~ ${format(dateRange.to, "PPP", { locale: ko })}`
                    : dateRange?.from
                      ? format(dateRange.from, "PPP", { locale: ko })
                      : "전체"}{" "}
                  총손익입니다
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>회원명</TableHead>
                        <TableHead className="text-right">거래 횟수</TableHead>
                        <TableHead className="text-right">거래 금액</TableHead>
                        <TableHead className="text-right">손익</TableHead>
                        <TableHead className="text-right">수수료</TableHead>
                        <TableHead className="text-right">순손익</TableHead>
                        <TableHead className="text-right">승률</TableHead>
                        <TableHead className="text-right">평균 손익</TableHead>
                        <TableHead className="text-right bg-muted/70">바이너리 옵션</TableHead>
                        <TableHead className="text-right bg-muted/70">가상화폐 선물</TableHead>
                        <TableHead className="text-right bg-muted/70">해외주식</TableHead>
                        <TableHead className="text-right bg-muted/70">선물거래</TableHead>
                        <TableHead className="text-right bg-muted/70">Forex</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {displayedProfits.map((profit) => (
                        <TableRow key={profit.id}>
                          <TableCell className="font-medium">{profit.userName}</TableCell>
                          <TableCell className="text-right">
                            <Badge variant="outline">{profit.totalTrades}건</Badge>
                          </TableCell>
                          <TableCell className="text-right font-semibold">
                            ₩{profit.totalAmount.toLocaleString()}
                          </TableCell>
                          <TableCell
                            className={cn(
                              "text-right font-semibold",
                              profit.totalProfit > 0 ? "text-green-600" : "text-red-600"
                            )}
                          >
                            <span className="inline-flex items-center gap-1">
                              {profit.totalProfit > 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                              {profit.totalProfit > 0 ? "+" : ""}₩{profit.totalProfit.toLocaleString()}
                            </span>
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground">
                            ₩{profit.totalFee.toLocaleString()}
                          </TableCell>
                          <TableCell
                            className={cn(
                              "text-right font-bold",
                              profit.netProfit > 0 ? "text-green-600" : "text-red-600"
                            )}
                          >
                            {profit.netProfit > 0 ? "+" : ""}₩{profit.netProfit.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right">
                            <Badge
                              variant={profit.winRate >= 50 ? "default" : "secondary"}
                              className={profit.winRate >= 50 ? "bg-green-600" : ""}
                            >
                              {profit.winRate.toFixed(1)}%
                            </Badge>
                          </TableCell>
                          <TableCell
                            className={cn(
                              "text-right font-medium",
                              profit.avgProfit > 0 ? "text-green-600" : "text-red-600"
                            )}
                          >
                            {profit.avgProfit > 0 ? "+" : ""}₩{profit.avgProfit.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right bg-muted/70">
                            {profit.binaryOptionProfit !== 0 ? (
                              <span className={profit.binaryOptionProfit > 0 ? "text-green-600" : "text-red-600"}>
                                {profit.binaryOptionProfit > 0 ? "+" : ""}₩{profit.binaryOptionProfit.toLocaleString()}
                              </span>
                            ) : (
                              "-"
                            )}
                          </TableCell>
                          <TableCell className="text-right bg-muted/70">
                            {profit.cryptoProfit !== 0 ? (
                              <span className={profit.cryptoProfit > 0 ? "text-green-600" : "text-red-600"}>
                                {profit.cryptoProfit > 0 ? "+" : ""}₩{profit.cryptoProfit.toLocaleString()}
                              </span>
                            ) : (
                              "-"
                            )}
                          </TableCell>
                          <TableCell className="text-right bg-muted/70">
                            {profit.stockProfit !== 0 ? (
                              <span className={profit.stockProfit > 0 ? "text-green-600" : "text-red-600"}>
                                {profit.stockProfit > 0 ? "+" : ""}₩{profit.stockProfit.toLocaleString()}
                              </span>
                            ) : (
                              "-"
                            )}
                          </TableCell>
                          <TableCell className="text-right bg-muted/70">
                            {profit.futuresProfit !== 0 ? (
                              <span className={profit.futuresProfit > 0 ? "text-green-600" : "text-red-600"}>
                                {profit.futuresProfit > 0 ? "+" : ""}₩{profit.futuresProfit.toLocaleString()}
                              </span>
                            ) : (
                              "-"
                            )}
                          </TableCell>
                          <TableCell className="text-right bg-muted/70">
                            {profit.forexProfit !== 0 ? (
                              <span className={profit.forexProfit > 0 ? "text-green-600" : "text-red-600"}>
                                {profit.forexProfit > 0 ? "+" : ""}₩{profit.forexProfit.toLocaleString()}
                              </span>
                            ) : (
                              "-"
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="py-12">
                <div className="text-center text-muted-foreground">
                  <TrendingUp className="mx-auto h-12 w-12 mb-4 opacity-50" />
                  <p>총손익 데이터가 없습니다</p>
                  <p className="text-sm mt-2">날짜 범위를 선택하고 조회 버튼을 클릭하세요</p>
                </div>
              </CardContent>
            </Card>
          )
        ) : selectedReferrerId ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center text-muted-foreground">
                <TrendingUp className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>회원을 선택하여 총손익을 확인하세요</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="py-12">
              <div className="text-center text-muted-foreground">
                <TrendingUp className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>추천인을 선택하여 시작하세요</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
