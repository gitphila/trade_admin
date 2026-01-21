"use client"

import { useState } from "react"
import { Topbar } from "@/components/topbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Search, Filter, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { DateRangePicker } from "@/components/date-range-picker"
import { format } from "date-fns"
import { ko } from "date-fns/locale"
import type { DateRange } from "react-day-picker"

type Transaction = {
  id: string
  gameType: string
  category: string
  krw: number
  usdc: number
  status: "완료" | "입금" | "출금"
  sender: string
  userName: string
  txHash: string
  createdAt: string
}

// 더미 거래 데이터
const dummyTransactions: Transaction[] = [
  {
    id: "1",
    gameType: "업체명1",
    category: "입금",
    krw: 300000,
    usdc: 222.22,
    status: "완료",
    sender: "추천인1",
    userName: "사용자1",
    txHash: "0x657f...a72c",
    createdAt: "2026. 01. 19. 오후 02:41",
  },
  {
    id: "2",
    gameType: "업체명2",
    category: "입금",
    krw: 2000000,
    usdc: 1353.82,
    status: "완료",
    sender: "추천인2",
    userName: "사용자2",
    txHash: "0x7d31...58ae",
    createdAt: "2026. 01. 19. 오후 02:41",
  },
  {
    id: "3",
    gameType: "업체명1",
    category: "입금",
    krw: 300000,
    usdc: 222.22,
    status: "완료",
    sender: "추천인3",
    userName: "사용자3",
    txHash: "0x95a5...f0b8",
    createdAt: "2026. 01. 19. 오후 02:40",
  },
  {
    id: "4",
    gameType: "업체명1",
    category: "입금",
    krw: 1100000,
    usdc: 814.81,
    status: "완료",
    sender: "추천인4",
    userName: "사용자4",
    txHash: "0x0c0d...94c8",
    createdAt: "2026. 01. 19. 오후 02:37",
  },
  {
    id: "5",
    gameType: "업체명1",
    category: "입금",
    krw: 100000,
    usdc: 74.07,
    status: "완료",
    sender: "추천인5",
    userName: "사용자5",
    txHash: "0x0003...55d7",
    createdAt: "2026. 01. 19. 오후 02:34",
  },
  {
    id: "6",
    gameType: "업체명1",
    category: "입금",
    krw: 10000,
    usdc: 7.41,
    status: "완료",
    sender: "추천인6",
    userName: "사용자6",
    txHash: "0x63c9...9e3a",
    createdAt: "2026. 01. 19. 오후 02:32",
  },
  {
    id: "7",
    gameType: "업체명1",
    category: "입금",
    krw: 1000000,
    usdc: 740.74,
    status: "완료",
    sender: "추천인7",
    userName: "사용자7",
    txHash: "0x9f4f...9c89",
    createdAt: "2026. 01. 19. 오후 02:31",
  },
  {
    id: "8",
    gameType: "업체명1",
    category: "입금",
    krw: 100000,
    usdc: 74.07,
    status: "완료",
    sender: "추천인3",
    userName: "사용자8",
    txHash: "0x6e04...4a71",
    createdAt: "2026. 01. 19. 오후 02:29",
  },
  {
    id: "9",
    gameType: "업체명1",
    category: "입금",
    krw: 10000,
    usdc: 7.41,
    status: "완료",
    sender: "추천인8",
    userName: "사용자9",
    txHash: "0x2216...c97b",
    createdAt: "2026. 01. 19. 오후 02:24",
  },
  {
    id: "10",
    gameType: "업체명2",
    category: "입금",
    krw: 160000,
    usdc: 108.31,
    status: "완료",
    sender: "추천인9",
    userName: "사용자10",
    txHash: "0xfade...97da",
    createdAt: "2026. 01. 19. 오후 02:21",
  },
]

export default function DealsPage() {
  const [transactions] = useState<Transaction[]>(dummyTransactions)
  const [searchTerm, setSearchTerm] = useState("")
  const [gameFilter, setGameFilter] = useState<string>("all")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [referrerFilter, setReferrerFilter] = useState<string>("all")
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(2026, 0, 1),
    to: new Date(2026, 0, 19),
  })
  const [pageSize, setPageSize] = useState("10")
  const [currentPage, setCurrentPage] = useState(1)

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.gameType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.txHash.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGame = gameFilter === "all" || tx.gameType === gameFilter
    const matchesCategory = categoryFilter === "all" || tx.category === categoryFilter
    const matchesReferrer = referrerFilter === "all" || tx.sender === referrerFilter
    return matchesSearch && matchesGame && matchesCategory && matchesReferrer
  })

  // 사용자별로 거래 데이터 그룹화
  const groupedTransactions = filteredTransactions.reduce((acc, tx) => {
    const key = `${tx.userName}-${tx.sender}-${tx.gameType}`
    if (!acc[key]) {
      acc[key] = {
        gameType: tx.gameType,
        sender: tx.sender,
        userName: tx.userName,
        totalUsdc: 0,
        totalFee: 0,
        count: 0,
      }
    }
    acc[key].totalUsdc += tx.usdc
    acc[key].totalFee += tx.usdc * 0.05
    acc[key].count += 1
    return acc
  }, {} as Record<string, { gameType: string; sender: string; userName: string; totalUsdc: number; totalFee: number; count: number }>)

  const groupedData = Object.values(groupedTransactions)

  const totalPages = Math.ceil(groupedData.length / parseInt(pageSize))
  const startIndex = (currentPage - 1) * parseInt(pageSize)
  const endIndex = startIndex + parseInt(pageSize)
  const currentData = groupedData.slice(startIndex, endIndex)

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar />

      <div className="flex-1 space-y-4 p-8 pt-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">정산 내역</h1>
          <p className="text-muted-foreground">
            {date?.from ? format(date.from, "yyyy-MM-dd", { locale: ko }) : ""} ~ {date?.to ? format(date.to, "yyyy-MM-dd", { locale: ko }) : ""} 기준 정산 내역
          </p>
        </div>

        {/* Filters Card */}
        <Card className="border-muted">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Filter className="h-5 w-5" />
              필터 및 검색
            </CardTitle>
            <CardDescription>업체, 추천인, 날짜, 검색어로 정산 내역을 필터링할 수 있습니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* First Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  <span className="mr-1">📄</span> 업체 선택
                </Label>
                <Select value={gameFilter} onValueChange={setGameFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="전체 업체" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체 업체</SelectItem>
                    <SelectItem value="업체명1">업체명1</SelectItem>
                    <SelectItem value="업체명2">업체명2</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  <span className="mr-1">👤</span> 추천인 선택
                </Label>
                <Select value={referrerFilter} onValueChange={setReferrerFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="전체 추천인" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체 추천인</SelectItem>
                    <SelectItem value="추천인1">추천인1</SelectItem>
                    <SelectItem value="추천인2">추천인2</SelectItem>
                    <SelectItem value="추천인3">추천인3</SelectItem>
                    <SelectItem value="추천인4">추천인4</SelectItem>
                    <SelectItem value="추천인5">추천인5</SelectItem>
                    <SelectItem value="추천인6">추천인6</SelectItem>
                    <SelectItem value="추천인7">추천인7</SelectItem>
                    <SelectItem value="추천인8">추천인8</SelectItem>
                    <SelectItem value="추천인9">추천인9</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  <span className="mr-1">📅</span> 날짜 범위
                </Label>
                <DateRangePicker date={date} onDateChange={setDate} width="w-full" />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  <span className="mr-1">🔢</span> 페이지당 항목 수
                </Label>
                <Select value={pageSize} onValueChange={setPageSize}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10개 보기</SelectItem>
                    <SelectItem value="20">20개 보기</SelectItem>
                    <SelectItem value="50">50개 보기</SelectItem>
                    <SelectItem value="100">100개 보기</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Second Row */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">
                <span className="mr-1">🔍</span> 검색
              </Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="업체명, 추천인명, 사용자명 등..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("")
                  setGameFilter("all")
                  setCategoryFilter("all")
                  setReferrerFilter("all")
                  setDate({
                    from: new Date(2026, 0, 1),
                    to: new Date(2026, 0, 19),
                  })
                }}
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                필터 초기화
              </Button>
              <Button>
                <Search className="mr-2 h-4 w-4" />
                검색/적용
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-2">
          {/* Statistics Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">회원 수</CardTitle>
                <span className="text-2xl">👥</span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {new Set(filteredTransactions.map(tx => tx.sender)).size}명
                </div>
                <p className="text-xs text-muted-foreground">고유 회원</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">총 거래 횟수</CardTitle>
                <span className="text-2xl">🔄</span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{filteredTransactions.length}건</div>
                <p className="text-xs text-muted-foreground">전체 거래</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">총 손익</CardTitle>
                <span className="text-2xl">💰</span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ₩{filteredTransactions.reduce((sum, tx) => sum + tx.krw, 0).toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground">
                  {filteredTransactions.reduce((sum, tx) => sum + tx.usdc, 0).toFixed(2)} USD
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">총 순익</CardTitle>
                <span className="text-2xl">📈</span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  ₩{Math.floor(filteredTransactions.reduce((sum, tx) => sum + tx.krw, 0) * 0.95).toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground">수수료 제외</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">총 수수료</CardTitle>
                <span className="text-2xl">💳</span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">
                  ₩{Math.floor(filteredTransactions.reduce((sum, tx) => sum + tx.krw, 0) * 0.05).toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground">수수료는 업체 관리자 문의</p>
              </CardContent>
            </Card>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              총 {groupedData.length}개 중 {startIndex + 1} - {Math.min(endIndex, groupedData.length)}개 표시중
            </p>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>업체명</TableHead>
                  <TableHead>추천인명</TableHead>
                  <TableHead>사용자명</TableHead>
                  <TableHead>금액 (USD)</TableHead>
                  <TableHead>수수료</TableHead>
                  <TableHead>거래 횟수</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentData.map((item, index) => (
                  <TableRow key={`${item.userName}-${item.sender}-${item.gameType}-${index}`}>
                    <TableCell className="font-medium">{item.gameType}</TableCell>
                    <TableCell>
                      <span className="text-blue-600">{item.sender}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-gray-600">{item.userName}</span>
                    </TableCell>
                    <TableCell className="font-semibold">
                      {item.totalUsdc.toFixed(2)} USD
                    </TableCell>
                    <TableCell className="text-blue-600">
                      {item.totalFee.toFixed(2)} USD
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.count}건</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              이전
            </Button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNum = i + 1
              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(pageNum)}
                >
                  {pageNum}
                </Button>
              )
            })}

            {totalPages > 5 && <span className="text-sm text-muted-foreground">...</span>}

            {totalPages > 5 && (
              <Button
                variant={currentPage === totalPages ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentPage(totalPages)}
              >
                {totalPages}
              </Button>
            )}

            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
            >
              다음
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
