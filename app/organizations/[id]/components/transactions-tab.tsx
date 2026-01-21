"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DateRangePicker } from "@/components/date-range-picker"
import { format, startOfToday, subDays } from "date-fns"
import { ko } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { Search, Receipt } from "lucide-react"
import type { DateRange } from "react-day-picker"
import { ReferrerList } from "./shared/referrer-list"
import { MemberList } from "./shared/member-list"
import type { Referrer, User, Transaction } from "./shared/types"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const getTransactionTypeColor = (type: Transaction["type"]) => {
  const colors = {
    바이너리옵션: "bg-purple-100 text-purple-800",
    가상화폐: "bg-orange-100 text-orange-800",
    해외주식: "bg-blue-100 text-blue-800",
    선물거래: "bg-green-100 text-green-800",
    외환거래: "bg-yellow-100 text-yellow-800",
  }
  return colors[type]
}

const getTransactionStatusColor = (status: Transaction["status"]) => {
  const colors = {
    체결: "bg-green-100 text-green-800",
    미체결: "bg-yellow-100 text-yellow-800",
    취소: "bg-red-100 text-red-800",
  }
  return colors[status]
}

// 더미 거래 내역 데이터
const dummyTransactions: Transaction[] = [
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
    3: [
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
    ],
  }
  return allMembers[referrerId] || []
}

type TransactionsTabProps = {
  referrers: Referrer[]
}

export function TransactionsTab({ referrers }: TransactionsTabProps) {
  const [selectedReferrerId, setSelectedReferrerId] = useState<number | null>(null)
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null)
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: subDays(startOfToday(), 18),
    to: startOfToday(),
  })
  const [transactionResults, setTransactionResults] = useState<Transaction[]>([])

  const members = selectedReferrerId ? getMembersForReferrer(selectedReferrerId) : []

  const handleReferrerSelect = (referrerId: number) => {
    setSelectedReferrerId(referrerId)
    setSelectedMemberId(null)
    setTransactionResults([])
  }

  const handleMemberSelect = (memberId: string) => {
    setSelectedMemberId(memberId)
    setTransactionResults([])
  }

  const handleSearchTransactions = () => {
    if (!selectedMemberId || !dateRange?.from) {
      setTransactionResults([])
      return
    }

    const filtered = dummyTransactions.filter((tx) => {
      const txDate = new Date(tx.createdAt)
      const fromDate = new Date(dateRange.from!)
      const toDate = dateRange.to ? new Date(dateRange.to) : new Date(dateRange.from!)
      
      txDate.setHours(0, 0, 0, 0)
      fromDate.setHours(0, 0, 0, 0)
      toDate.setHours(0, 0, 0, 0)
      
      return tx.userId === selectedMemberId && txDate >= fromDate && txDate <= toDate
    })
    setTransactionResults(filtered)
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

      {/* 오른쪽: 날짜 선택 및 거래 내역 */}
      <div className={cn("space-y-4", selectedReferrerId ? "col-span-8" : "col-span-10")}>
        {selectedMemberId && (
          <Card>
            <CardHeader>
              <CardTitle>거래 내역 조회</CardTitle>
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
                <Button onClick={handleSearchTransactions} disabled={!selectedMemberId || !dateRange?.from}>
                  <Search className="mr-2 h-4 w-4" />
                  조회
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {transactionResults.length > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>체결된 거래 내역</CardTitle>
              <CardDescription>
                {members.find((m) => m.id === selectedMemberId)?.name}님의{" "}
                {dateRange?.from && dateRange?.to
                  ? `${format(dateRange.from, "PPP", { locale: ko })} ~ ${format(dateRange.to, "PPP", { locale: ko })}`
                  : dateRange?.from
                    ? format(dateRange.from, "PPP", { locale: ko })
                    : ""}{" "}
                거래 내역
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>거래 시각</TableHead>
                    <TableHead>거래 유형</TableHead>
                    <TableHead>심볼</TableHead>
                    <TableHead>매수/매도</TableHead>
                    <TableHead className="text-right">거래 금액</TableHead>
                    <TableHead className="text-right">손익</TableHead>
                    <TableHead className="text-right">수수료</TableHead>
                    <TableHead>상태</TableHead>
                    <TableHead className="text-right">진입가</TableHead>
                    <TableHead className="text-right">체결가</TableHead>
                    <TableHead className="text-right">레버리지</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {/* 합계 행 */}
                  <TableRow className="bg-muted/50 font-semibold">
                    <TableCell colSpan={4} className="text-center">
                      합계
                    </TableCell>
                    <TableCell className="text-right">
                      ₩{transactionResults.reduce((sum, tx) => sum + tx.amount, 0).toLocaleString()}
                    </TableCell>
                    <TableCell
                      className={cn(
                        "text-right font-bold",
                        transactionResults.reduce((sum, tx) => sum + tx.profit, 0) > 0
                          ? "text-green-600"
                          : "text-red-600"
                      )}
                    >
                      {transactionResults.reduce((sum, tx) => sum + tx.profit, 0) > 0 ? "+" : ""}₩
                      {transactionResults.reduce((sum, tx) => sum + tx.profit, 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      ₩{transactionResults.reduce((sum, tx) => sum + tx.fee, 0).toLocaleString()}
                    </TableCell>
                    <TableCell colSpan={4}></TableCell>
                  </TableRow>

                  {/* 거래 내역 */}
                  {transactionResults.map((tx) => (
                    <TableRow key={tx.id}>
                      <TableCell className="text-sm">
                        {new Date(tx.createdAt).toLocaleString("ko-KR")}
                      </TableCell>
                      <TableCell>
                        <Badge className={getTransactionTypeColor(tx.type)}>{tx.type}</Badge>
                      </TableCell>
                      <TableCell className="font-mono font-semibold">{tx.symbol}</TableCell>
                      <TableCell>
                        <Badge variant={tx.tradeType === "매수" ? "default" : "outline"}>{tx.tradeType}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-semibold">₩{tx.amount.toLocaleString()}</TableCell>
                      <TableCell
                        className={cn(
                          "text-right font-semibold",
                          tx.profit > 0 ? "text-green-600" : "text-red-600"
                        )}
                      >
                        {tx.profit > 0 ? "+" : ""}₩{tx.profit.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        ₩{tx.fee.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Badge className={getTransactionStatusColor(tx.status)}>{tx.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-mono text-sm">
                        {tx.entryPrice.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right font-mono text-sm">
                        {tx.exitPrice.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right">
                        {tx.leverage ? (
                          <Badge variant="secondary">{tx.leverage}x</Badge>
                        ) : (
                          <span className="text-muted-foreground text-sm">-</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ) : selectedMemberId && dateRange?.from ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center text-muted-foreground">
                <Receipt className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>선택한 날짜 범위에 거래 내역이 없습니다</p>
                <p className="text-sm mt-2">다른 날짜 범위를 선택해주세요</p>
              </div>
            </CardContent>
          </Card>
        ) : selectedReferrerId ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center text-muted-foreground">
                <Receipt className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>회원과 날짜 범위를 선택한 후 조회 버튼을 클릭하세요</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="py-12">
              <div className="text-center text-muted-foreground">
                <Receipt className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>추천인을 선택하여 시작하세요</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
