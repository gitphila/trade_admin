"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DateRangePicker } from "@/components/date-range-picker"
import { format, subDays, startOfToday } from "date-fns"
import { ko } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { Users, LogIn, LogOut, ArrowDownToLine, ArrowUpFromLine, TrendingUp, Search } from "lucide-react"
import type { DateRange } from "react-day-picker"
import { ReferrerList } from "../shared/referrer-list"
import { MemberList } from "../shared/member-list"
import type { Referrer, User, ActivityLog } from "../shared/types"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

// 더미 활동 로그 데이터
const dummyActivityLogs: ActivityLog[] = [
  {
    id: "LOG-001",
    userId: "1",
    timestamp: "2026-01-19 14:30:25",
    action: "로그인",
    details: "성공적으로 로그인했습니다",
    ipAddress: "192.168.1.100",
  },
  {
    id: "LOG-002",
    userId: "1",
    timestamp: "2026-01-19 14:32:10",
    action: "거래",
    details: "EUR/USD 바이너리옵션 거래 (₩100,000)",
    ipAddress: "192.168.1.100",
  },
  {
    id: "LOG-003",
    userId: "1",
    timestamp: "2026-01-19 13:00:00",
    action: "입금",
    details: "은행 계좌에서 ₩1,000,000 입금",
    ipAddress: "192.168.1.100",
  },
  {
    id: "LOG-004",
    userId: "2",
    timestamp: "2026-01-19 10:15:00",
    action: "로그인",
    details: "성공적으로 로그인했습니다",
    ipAddress: "192.168.1.105",
  },
  {
    id: "LOG-005",
    userId: "2",
    timestamp: "2026-01-19 10:20:00",
    action: "출금",
    details: "₩500,000 출금 요청",
    ipAddress: "192.168.1.105",
  },
  {
    id: "LOG-006",
    userId: "3",
    timestamp: "2026-01-19 09:30:00",
    action: "로그인",
    details: "성공적으로 로그인했습니다",
    ipAddress: "192.168.1.110",
  },
  {
    id: "LOG-007",
    userId: "3",
    timestamp: "2026-01-19 09:35:00",
    action: "정보수정",
    details: "프로필 정보를 수정했습니다",
    ipAddress: "192.168.1.110",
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

type MemberHistoryTabProps = {
  referrers: Referrer[]
}

export function MemberHistoryTab({ referrers }: MemberHistoryTabProps) {
  const [selectedReferrerId, setSelectedReferrerId] = useState<number | null>(null)
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null)
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: subDays(startOfToday(), 18),
    to: startOfToday(),
  })
  const [displayedLogs, setDisplayedLogs] = useState<ActivityLog[]>([])

  const members = selectedReferrerId ? getMembersForReferrer(selectedReferrerId) : []

  const handleReferrerSelect = (referrerId: number) => {
    setSelectedReferrerId(referrerId)
    setSelectedMemberId(null)
    setDisplayedLogs([])
  }

  const handleMemberSelect = (memberId: string) => {
    setSelectedMemberId(memberId)
    setDisplayedLogs([])
  }

  const handleSearch = () => {
    if (!selectedMemberId) return

    if (!dateRange?.from) {
      setDisplayedLogs([])
      return
    }

    let filtered = dummyActivityLogs.filter((log) => log.userId === selectedMemberId)

    filtered = filtered.filter((log) => {
      const logDate = new Date(log.timestamp)
      const fromDate = new Date(dateRange.from!)
      const toDate = dateRange.to ? new Date(dateRange.to) : new Date(dateRange.from!)

      logDate.setHours(0, 0, 0, 0)
      fromDate.setHours(0, 0, 0, 0)
      toDate.setHours(0, 0, 0, 0)

      return logDate >= fromDate && logDate <= toDate
    })

    setDisplayedLogs(filtered)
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

      {/* 오른쪽: 날짜 선택 및 활동 기록 */}
      <div className={cn("space-y-4", selectedReferrerId ? "col-span-8" : "col-span-10")}>
        {selectedMemberId && (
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
                <Button onClick={handleSearch} disabled={!selectedMemberId || !dateRange?.from}>
                  <Search className="mr-2 h-4 w-4" />
                  조회
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {selectedMemberId ? (
          displayedLogs.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>회원 활동 기록</CardTitle>
                <CardDescription>
                  {members.find((m) => m.id === selectedMemberId)?.name}님의{" "}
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
        ) : selectedReferrerId ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center text-muted-foreground">
                <Users className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>회원을 선택하여 활동 기록을 확인하세요</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="py-12">
              <div className="text-center text-muted-foreground">
                <Users className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>추천인을 선택하여 시작하세요</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
