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
import { Users, LogIn, LogOut, ArrowDownToLine, ArrowUpFromLine, TrendingUp, Search } from "lucide-react"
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

type ActivityLog = {
  id: string
  userId: string
  timestamp: string
  action: "로그인" | "로그아웃" | "입금" | "출금" | "거래" | "회원가입" | "정보수정"
  details: string
  ipAddress?: string
}

// 더미 활동 로그 데이터
const dummyActivityLogs: ActivityLog[] = [
  {
    id: "LOG-001",
    userId: "USER-001",
    timestamp: "2026-01-19 14:30:25",
    action: "로그인",
    details: "성공적으로 로그인했습니다",
    ipAddress: "192.168.1.100",
  },
  {
    id: "LOG-002",
    userId: "USER-001",
    timestamp: "2026-01-19 14:32:10",
    action: "거래",
    details: "EUR/USD 바이너리옵션 거래 (₩100,000)",
    ipAddress: "192.168.1.100",
  },
  {
    id: "LOG-003",
    userId: "USER-001",
    timestamp: "2026-01-19 13:00:00",
    action: "입금",
    details: "은행 계좌에서 ₩1,000,000 입금",
    ipAddress: "192.168.1.100",
  },
  {
    id: "LOG-004",
    userId: "USER-001",
    timestamp: "2026-01-19 12:45:30",
    action: "로그아웃",
    details: "정상적으로 로그아웃했습니다",
    ipAddress: "192.168.1.100",
  },
  {
    id: "LOG-005",
    userId: "USER-002",
    timestamp: "2026-01-19 10:15:00",
    action: "로그인",
    details: "성공적으로 로그인했습니다",
    ipAddress: "192.168.1.105",
  },
  {
    id: "LOG-006",
    userId: "USER-002",
    timestamp: "2026-01-19 10:20:00",
    action: "출금",
    details: "₩500,000 출금 요청",
    ipAddress: "192.168.1.105",
  },
  {
    id: "LOG-007",
    userId: "USER-003",
    timestamp: "2026-01-19 09:30:00",
    action: "로그인",
    details: "성공적으로 로그인했습니다",
    ipAddress: "192.168.1.110",
  },
  {
    id: "LOG-008",
    userId: "USER-003",
    timestamp: "2026-01-19 09:35:00",
    action: "정보수정",
    details: "프로필 정보를 수정했습니다",
    ipAddress: "192.168.1.110",
  },
  {
    id: "LOG-009",
    userId: "USER-005",
    timestamp: "2026-01-18 16:00:00",
    action: "회원가입",
    details: "새로운 계정이 생성되었습니다",
    ipAddress: "192.168.1.120",
  },
  {
    id: "LOG-010",
    userId: "USER-005",
    timestamp: "2026-01-18 16:05:00",
    action: "입금",
    details: "카드로 ₩3,000,000 입금",
    ipAddress: "192.168.1.120",
  },
]

const getActionColor = (action: ActivityLog["action"]) => {
  const colors = {
    로그인: "bg-blue-100 text-blue-800",
    로그아웃: "bg-gray-100 text-gray-800",
    입금: "bg-green-100 text-green-800",
    출금: "bg-orange-100 text-orange-800",
    거래: "bg-purple-100 text-purple-800",
    회원가입: "bg-cyan-100 text-cyan-800",
    정보수정: "bg-yellow-100 text-yellow-800",
  }
  return colors[action]
}

const getActionIcon = (action: ActivityLog["action"]) => {
  const icons = {
    로그인: LogIn,
    로그아웃: LogOut,
    입금: ArrowDownToLine,
    출금: ArrowUpFromLine,
    거래: TrendingUp,
    회원가입: Users,
    정보수정: Users,
  }
  const Icon = icons[action]
  return <Icon className="h-4 w-4" />
}

type MemberHistoryTabProps = {
  users: User[]
}

export function MemberHistoryTab({ users }: MemberHistoryTabProps) {
  const [selectedUser, setSelectedUser] = useState<string | null>(null)
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: subDays(startOfToday(), 18),
    to: startOfToday(),
  })
  const [displayedLogs, setDisplayedLogs] = useState<ActivityLog[]>([])

  const handleSearch = () => {
    if (!selectedUser) return

    // 날짜 범위가 선택되지 않았으면 조회하지 않음
    if (!dateRange?.from) {
      setDisplayedLogs([])
      return
    }

    let filtered = dummyActivityLogs.filter((log) => log.userId === selectedUser)

    filtered = filtered.filter((log) => {
      const logDate = new Date(log.timestamp)
      const fromDate = new Date(dateRange.from!)
      const toDate = dateRange.to ? new Date(dateRange.to) : new Date(dateRange.from!)

      // 시간을 무시하고 날짜만 비교
      logDate.setHours(0, 0, 0, 0)
      fromDate.setHours(0, 0, 0, 0)
      toDate.setHours(0, 0, 0, 0)

      return logDate >= fromDate && logDate <= toDate
    })

    setDisplayedLogs(filtered)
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

      {/* 오른쪽: 날짜 선택 및 활동 기록 */}
      <div className="col-span-9 space-y-4">
        {selectedUser && (
          <Card>
            <CardHeader>
              <CardTitle>활동 기록 조회</CardTitle>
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
                <Button onClick={handleSearch} disabled={!selectedUser || !dateRange?.from}>
                  <Search className="mr-2 h-4 w-4" />
                  조회
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {selectedUser ? (
          displayedLogs.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>회원 활동 기록</CardTitle>
                <CardDescription>
                  {users.find((u) => u.id === selectedUser)?.name}님의{" "}
                  {dateRange?.from && dateRange?.to
                    ? `${format(dateRange.from, "PPP", { locale: ko })} ~ ${format(dateRange.to, "PPP", { locale: ko })}`
                    : dateRange?.from
                      ? format(dateRange.from, "PPP", { locale: ko })
                      : "전체"}{" "}
                  활동 내역입니다
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>시각</TableHead>
                      <TableHead>행동</TableHead>
                      <TableHead>상세 정보</TableHead>
                      <TableHead>IP 주소</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {displayedLogs.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="text-sm">
                          {new Date(log.timestamp).toLocaleString("ko-KR")}
                        </TableCell>
                        <TableCell>
                          <Badge className={getActionColor(log.action)}>
                            <span className="mr-1">{getActionIcon(log.action)}</span>
                            {log.action}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{log.details}</TableCell>
                        <TableCell className="font-mono text-sm text-muted-foreground">
                          {log.ipAddress || "-"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="py-12">
                <div className="text-center text-muted-foreground">
                  <Users className="mx-auto h-12 w-12 mb-4 opacity-50" />
                  <p>활동 기록이 없습니다</p>
                  <p className="text-sm mt-2">날짜 범위를 선택하고 조회 버튼을 클릭하세요</p>
                </div>
              </CardContent>
            </Card>
          )
        ) : (
          <Card>
            <CardContent className="py-12">
              <div className="text-center text-muted-foreground">
                <Users className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>회원을 선택하여 활동 기록을 확인하세요</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
