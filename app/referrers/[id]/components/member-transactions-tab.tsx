"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { DateRangePicker } from "@/components/date-range-picker"
import { format, startOfToday, subDays } from "date-fns"
import { ko } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { Search, Receipt, Users } from "lucide-react"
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

type MemberTransactionsTabProps = {
  users: User[]
  transactions: Transaction[]
}

export function MemberTransactionsTab({ users, transactions }: MemberTransactionsTabProps) {
  const [selectedUser, setSelectedUser] = useState<string | null>(null)
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: subDays(startOfToday(), 18),
    to: startOfToday(),
  })
  const [transactionResults, setTransactionResults] = useState<Transaction[]>([])

  const handleSearchTransactions = () => {
    if (!selectedUser || !dateRange?.from) {
      setTransactionResults([])
      return
    }

    const filtered = transactions.filter((tx) => {
      const txDate = new Date(tx.createdAt)
      const fromDate = new Date(dateRange.from!)
      const toDate = dateRange.to ? new Date(dateRange.to) : new Date(dateRange.from!)
      
      // 시간을 무시하고 날짜만 비교
      txDate.setHours(0, 0, 0, 0)
      fromDate.setHours(0, 0, 0, 0)
      toDate.setHours(0, 0, 0, 0)
      
      return tx.userId === selectedUser && txDate >= fromDate && txDate <= toDate
    })
    setTransactionResults(filtered)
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

      {/* 오른쪽: 날짜 선택 및 거래 내역 */}
      <div className="col-span-9 space-y-4">
        {/* 날짜 선택 및 조회 */}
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
              <Button onClick={handleSearchTransactions} disabled={!selectedUser || !dateRange?.from}>
                <Search className="mr-2 h-4 w-4" />
                조회
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 거래 내역 테이블 */}
        {transactionResults.length > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>체결된 거래 내역</CardTitle>
              <CardDescription>
                {users.find((u) => u.id === selectedUser)?.name}님의{" "}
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
        ) : selectedUser && dateRange?.from ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center text-muted-foreground">
                <Receipt className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>선택한 날짜 범위에 거래 내역이 없습니다</p>
                <p className="text-sm mt-2">다른 날짜 범위를 선택해주세요</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="py-12">
              <div className="text-center text-muted-foreground">
                <Users className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>회원과 날짜 범위를 선택한 후 조회 버튼을 클릭하세요</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
