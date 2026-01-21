"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Topbar } from "@/components/topbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Plus, Search, MoreHorizontal, Eye, Edit, Trash2, Mail, Users, TrendingUp, DollarSign, ArrowUp, ArrowDown, Building2, Hash } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type Referrer = {
  id: string
  name: string
  email: string
  phone: string
  organizationId: string
  organizationName: string
  referralCode: string
  status: "활성" | "비활성" | "대기"
  avatar: string
  totalUsers: number
  totalRevenue: number
  commissionRate: number
  binaryOptionFee: number
  cryptoFee: number
  stockFee: number
  futuresFee: number
  forexFee: number
  createdAt: string
  notes: string
}

// 더미 추천인 데이터
const initialReferrers: Referrer[] = [
  {
    id: "REF-001",
    name: "추천인1",
    email: "referrer1@example.com",
    phone: "+82 10-1234-5678",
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
    notes: "우수 추천인",
  },
  {
    id: "REF-002",
    name: "추천인2",
    email: "referrer2@example.com",
    phone: "+82 10-2345-6789",
    organizationId: "ORG-002",
    organizationName: "업체명2",
    referralCode: "REF2D4E5F",
    status: "활성",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    totalUsers: 38,
    totalRevenue: 8900000,
    commissionRate: 5,
    binaryOptionFee: 4.0,
    cryptoFee: 2.5,
    stockFee: 2.0,
    futuresFee: 3.0,
    forexFee: 2.5,
    createdAt: "2023-12-15",
    notes: "신규 가입 활성화 중",
  },
  {
    id: "REF-003",
    name: "추천인3",
    email: "referrer3@example.com",
    phone: "+82 10-3456-7890",
    organizationId: "ORG-001",
    organizationName: "업체명1",
    referralCode: "REF3G6H7I",
    status: "활성",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    totalUsers: 62,
    totalRevenue: 15800000,
    commissionRate: 5,
    binaryOptionFee: 3.0,
    cryptoFee: 1.8,
    stockFee: 1.2,
    futuresFee: 2.2,
    forexFee: 1.8,
    createdAt: "2023-11-20",
    notes: "최우수 추천인",
  },
  {
    id: "REF-004",
    name: "추천인4",
    email: "referrer4@example.com",
    phone: "+82 10-4567-8901",
    organizationId: "ORG-001",
    organizationName: "업체명1",
    referralCode: "REF4J8K9L",
    status: "활성",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    totalUsers: 28,
    totalRevenue: 6200000,
    commissionRate: 5,
    binaryOptionFee: 3.5,
    cryptoFee: 2.0,
    stockFee: 1.5,
    futuresFee: 2.5,
    forexFee: 2.0,
    createdAt: "2023-10-15",
    notes: "",
  },
  {
    id: "REF-005",
    name: "추천인5",
    email: "referrer5@example.com",
    phone: "+82 10-5678-9012",
    organizationId: "ORG-001",
    organizationName: "업체명1",
    referralCode: "REF5M0N1O",
    status: "비활성",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    totalUsers: 12,
    totalRevenue: 2100000,
    commissionRate: 5,
    binaryOptionFee: 3.0,
    cryptoFee: 1.5,
    stockFee: 1.0,
    futuresFee: 2.0,
    forexFee: 1.5,
    createdAt: "2024-01-05",
    notes: "휴면 계정",
  },
  {
    id: "REF-006",
    name: "추천인6",
    email: "referrer6@example.com",
    phone: "+82 10-6789-0123",
    organizationId: "ORG-001",
    organizationName: "업체명1",
    referralCode: "REF6P2Q3R",
    status: "활성",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    totalUsers: 51,
    totalRevenue: 11300000,
    commissionRate: 5,
    binaryOptionFee: 4.0,
    cryptoFee: 2.2,
    stockFee: 1.8,
    futuresFee: 2.8,
    forexFee: 2.2,
    createdAt: "2023-09-10",
    notes: "",
  },
  {
    id: "REF-007",
    name: "추천인7",
    email: "referrer7@example.com",
    phone: "+82 10-7890-1234",
    organizationId: "ORG-001",
    organizationName: "업체명1",
    referralCode: "REF7S4T5U",
    status: "활성",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop&crop=face",
    totalUsers: 34,
    totalRevenue: 7800000,
    commissionRate: 5,
    binaryOptionFee: 3.5,
    cryptoFee: 2.0,
    stockFee: 1.5,
    futuresFee: 2.5,
    forexFee: 2.0,
    createdAt: "2023-11-01",
    notes: "",
  },
  {
    id: "REF-008",
    name: "추천인8",
    email: "referrer8@example.com",
    phone: "+82 10-8901-2345",
    organizationId: "ORG-001",
    organizationName: "업체명1",
    referralCode: "REF8V6W7X",
    status: "활성",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&h=150&fit=crop&crop=face",
    totalUsers: 19,
    totalRevenue: 4200000,
    commissionRate: 5,
    binaryOptionFee: 3.0,
    cryptoFee: 1.8,
    stockFee: 1.3,
    futuresFee: 2.3,
    forexFee: 1.8,
    createdAt: "2023-12-20",
    notes: "",
  },
  {
    id: "REF-009",
    name: "추천인9",
    email: "referrer9@example.com",
    phone: "+82 10-9012-3456",
    organizationId: "ORG-002",
    organizationName: "업체명2",
    referralCode: "REF9Y8Z9A",
    status: "활성",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face",
    totalUsers: 41,
    totalRevenue: 9800000,
    commissionRate: 5,
    binaryOptionFee: 3.8,
    cryptoFee: 2.3,
    stockFee: 1.7,
    futuresFee: 2.7,
    forexFee: 2.3,
    createdAt: "2023-10-25",
    notes: "",
  },
]

// 업체명 목록 추출
const organizations = Array.from(new Set(initialReferrers.map(r => r.organizationName))).sort()

const getStatusColor = (status: Referrer["status"]) => {
  const colors = {
    활성: "bg-green-100 text-green-800",
    비활성: "bg-gray-100 text-gray-800",
    대기: "bg-yellow-100 text-yellow-800",
  }
  return colors[status]
}

export default function ReferrersPage() {
  const router = useRouter()
  const [referrers, setReferrers] = useState<Referrer[]>(initialReferrers)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedOrg, setSelectedOrg] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("org")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingReferrer, setEditingReferrer] = useState<Referrer | null>(null)

  const handleSortChange = (newSortBy: string) => {
    if (sortBy === newSortBy) {
      // 같은 정렬 기준을 다시 선택하면 순서 반전
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      // 다른 정렬 기준을 선택하면 새로운 기준으로 변경하고 오름차순으로 초기화
      setSortBy(newSortBy)
      setSortOrder("asc")
    }
  }

  const filteredReferrers = referrers.filter((referrer) => {
    const matchesSearch =
      referrer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      referrer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      referrer.phone.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesOrg = selectedOrg === "all" || referrer.organizationName === selectedOrg
    return matchesSearch && matchesOrg
  })

  // 정렬 적용
  const sortedReferrers = [...filteredReferrers].sort((a, b) => {
    let comparison = 0
    
    switch (sortBy) {
      case "org":
        comparison = a.organizationName.localeCompare(b.organizationName, 'ko')
        break
      case "name":
        comparison = a.name.localeCompare(b.name, 'ko')
        break
      case "users":
        comparison = a.totalUsers - b.totalUsers
        break
      case "revenue":
        comparison = a.totalRevenue - b.totalRevenue
        break
      default:
        comparison = 0
    }
    
    return sortOrder === "asc" ? comparison : -comparison
  })

  // 통계 계산
  const stats = {
    total: sortedReferrers.length,
    active: sortedReferrers.filter(r => r.status === "활성").length,
    totalUsers: sortedReferrers.reduce((sum, r) => sum + r.totalUsers, 0),
    totalRevenue: sortedReferrers.reduce((sum, r) => sum + r.totalRevenue, 0),
  }

  const handleAddReferrer = (referrerData: Partial<Referrer>) => {
    const newReferrer: Referrer = {
      id: `REF-${String(referrers.length + 1).padStart(3, "0")}`,
      name: referrerData.name || "",
      email: referrerData.email || "",
      phone: referrerData.phone || "",
      organizationId: "ORG-001",
      organizationName: referrerData.organizationName || "업체명1",
      referralCode: referrerData.referralCode || `REF${Math.random().toString(36).substring(2, 11).toUpperCase()}`,
      status: referrerData.status || "대기",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      totalUsers: 0,
      totalRevenue: 0,
      commissionRate: 5,
      binaryOptionFee: 3.5,
      cryptoFee: 2.0,
      stockFee: 1.5,
      futuresFee: 2.5,
      forexFee: 2.0,
      createdAt: new Date().toISOString().split("T")[0],
      notes: referrerData.notes || "",
    }
    setReferrers([...referrers, newReferrer])
    setIsDialogOpen(false)
  }

  const handleEditReferrer = (referrerData: Partial<Referrer>) => {
    if (editingReferrer) {
      setReferrers(
        referrers.map((referrer) => (referrer.id === editingReferrer.id ? { ...referrer, ...referrerData } : referrer)),
      )
      setEditingReferrer(null)
      setIsDialogOpen(false)
    }
  }

  const handleDeleteReferrer = (referrerId: string) => {
    setReferrers(referrers.filter((referrer) => referrer.id !== referrerId))
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar />

      <div className="flex-1 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">추천인 관리</h1>
            <p className="text-muted-foreground">업체별 추천인을 관리하고 성과를 추적하세요</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => setEditingReferrer(null)}>
                <Plus className="mr-2 h-4 w-4" />
                새 추천인 추가
              </Button>
            </DialogTrigger>
            <ReferrerDialog
              referrer={editingReferrer}
              onSave={editingReferrer ? handleEditReferrer : handleAddReferrer}
              onCancel={() => {
                setIsDialogOpen(false)
                setEditingReferrer(null)
              }}
            />
          </Dialog>
        </div>

        {/* 통계 카드 */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">총 추천인</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}명</div>
              <p className="text-xs text-muted-foreground">활성: {stats.active}명</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">총 가입자</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}명</div>
              <p className="text-xs text-muted-foreground">추천인당 평균: {stats.total > 0 ? Math.round(stats.totalUsers / stats.total) : 0}명</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="flex-1 max-w-sm">
            <Label className="text-sm font-medium mb-2 block">업체 선택</Label>
            <Select value={selectedOrg} onValueChange={setSelectedOrg}>
              <SelectTrigger>
                <SelectValue placeholder="업체 선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">전체 업체</SelectItem>
                {organizations.map((org) => (
                  <SelectItem key={org} value={org}>{org}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1">
            <Label className="text-sm font-medium mb-2 block">정렬</Label>
            <div className="flex gap-2">
              <Button
                variant={sortBy === "org" ? "default" : "outline"}
                size="sm"
                onClick={() => handleSortChange("org")}
                className="flex items-center gap-1"
              >
                업체명
                {sortBy === "org" && (
                  sortOrder === "asc" ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />
                )}
              </Button>
              <Button
                variant={sortBy === "name" ? "default" : "outline"}
                size="sm"
                onClick={() => handleSortChange("name")}
                className="flex items-center gap-1"
              >
                추천인명
                {sortBy === "name" && (
                  sortOrder === "asc" ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />
                )}
              </Button>
              <Button
                variant={sortBy === "users" ? "default" : "outline"}
                size="sm"
                onClick={() => handleSortChange("users")}
                className="flex items-center gap-1"
              >
                유저수
                {sortBy === "users" && (
                  sortOrder === "asc" ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />
                )}
              </Button>
              <Button
                variant={sortBy === "revenue" ? "default" : "outline"}
                size="sm"
                onClick={() => handleSortChange("revenue")}
                className="flex items-center gap-1"
              >
                거래액
                {sortBy === "revenue" && (
                  sortOrder === "asc" ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />
                )}
              </Button>
            </div>
          </div>
          <div className="flex-1 max-w-sm">
            <Label className="text-sm font-medium mb-2 block">검색</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="이름, 이메일, 전화번호로 검색..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* 추천인 카드 그리드 */}
        {sortedReferrers.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center h-64">
              <Users className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-lg font-medium">추천인이 없습니다</p>
              <p className="text-sm text-muted-foreground">
                {searchTerm || selectedOrg !== "all" ? '검색 결과가 없습니다' : '새 추천인을 추가해보세요'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sortedReferrers.map((referrer) => (
              <Card 
                key={referrer.id} 
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => router.push(`/referrers/${referrer.id}`)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={referrer.avatar || "/placeholder.svg"} className="object-cover" />
                        <AvatarFallback>
                          {referrer.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{referrer.name}</CardTitle>
                        <CardDescription>{referrer.organizationName}</CardDescription>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>작업</DropdownMenuLabel>
                        <DropdownMenuItem
                          onClick={(e) => {
                            e.stopPropagation()
                            router.push(`/referrers/${referrer.id}`)
                          }}
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          상세 보기
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={(e) => {
                            e.stopPropagation()
                            setEditingReferrer(referrer)
                            setIsDialogOpen(true)
                          }}
                        >
                          <Edit className="mr-2 h-4 w-4" />
                          추천인 수정
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          className="text-red-600" 
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDeleteReferrer(referrer.id)
                          }}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          추천인 삭제
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge className={getStatusColor(referrer.status)}>{referrer.status}</Badge>
                    <span className="text-sm text-muted-foreground">
                      가입일: {new Date(referrer.createdAt).toLocaleDateString('ko-KR')}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">업체 코드:</span>
                      <span className="font-mono font-semibold">{referrer.organizationId}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Hash className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">레퍼럴 코드:</span>
                      <span className="font-mono font-semibold">{referrer.referralCode}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span className="truncate">{referrer.email}</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">가입자 수</span>
                      <span className="font-semibold">{referrer.totalUsers}명</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">총 매출</span>
                      <span className="font-semibold">₩{referrer.totalRevenue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">커미션 ({referrer.commissionRate}%)</span>
                      <span className="font-semibold text-green-600">
                        ₩{Math.floor(referrer.totalRevenue * (referrer.commissionRate / 100)).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="pt-2 border-t space-y-1">
                    <div className="text-xs font-semibold text-muted-foreground mb-2">수수료율</div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">바이너리 옵션</span>
                        <span className="font-semibold">{referrer.binaryOptionFee}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">가상화폐</span>
                        <span className="font-semibold">{referrer.cryptoFee}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">해외 주식</span>
                        <span className="font-semibold">{referrer.stockFee}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">선물 거래</span>
                        <span className="font-semibold">{referrer.futuresFee}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">외환 거래</span>
                        <span className="font-semibold">{referrer.forexFee}%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function ReferrerDialog({
  referrer,
  onSave,
  onCancel,
}: {
  referrer: Referrer | null
  onSave: (data: Partial<Referrer>) => void
  onCancel: () => void
}) {
  const [formData, setFormData] = useState({
    name: referrer?.name || "",
    email: referrer?.email || "",
    organizationName: referrer?.organizationName || "업체명1",
    referralCode: referrer?.referralCode || "",
    status: referrer?.status || "대기",
    binaryOptionFee: referrer?.binaryOptionFee || 3.5,
    cryptoFee: referrer?.cryptoFee || 2.0,
    stockFee: referrer?.stockFee || 1.5,
    futuresFee: referrer?.futuresFee || 2.5,
    forexFee: referrer?.forexFee || 2.0,
    notes: referrer?.notes || "",
  })

  // referrer가 변경될 때마다 formData 업데이트
  useEffect(() => {
    if (referrer) {
      setFormData({
        name: referrer.name,
        email: referrer.email,
        organizationName: referrer.organizationName,
        referralCode: referrer.referralCode,
        status: referrer.status,
        binaryOptionFee: referrer.binaryOptionFee,
        cryptoFee: referrer.cryptoFee,
        stockFee: referrer.stockFee,
        futuresFee: referrer.futuresFee,
        forexFee: referrer.forexFee,
        notes: referrer.notes,
      })
    } else {
      // 새 추천인 추가 시 초기값
      setFormData({
        name: "",
        email: "",
        organizationName: "업체명1",
        referralCode: "",
        status: "대기",
        binaryOptionFee: 3.5,
        cryptoFee: 2.0,
        stockFee: 1.5,
        futuresFee: 2.5,
        forexFee: 2.0,
        notes: "",
      })
    }
  }, [referrer])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>{referrer ? "추천인 수정" : "새 추천인 추가"}</DialogTitle>
        <DialogDescription>
          {referrer ? "아래의 추천인 정보를 업데이트하세요." : "새로운 추천인을 생성하세요."}
        </DialogDescription>
      </DialogHeader>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">이름</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">이메일</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="organizationName">업체명</Label>
          <Select
            value={formData.organizationName}
            onValueChange={(value) => setFormData({ ...formData, organizationName: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {organizations.map((org) => (
                <SelectItem key={org} value={org}>{org}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="referralCode">레퍼럴 코드</Label>
          <Input
            id="referralCode"
            value={formData.referralCode}
            onChange={(e) => setFormData({ ...formData, referralCode: e.target.value })}
            placeholder="자동 생성됨"
          />
        </div>
        
        {/* 수수료율 섹션 */}
        <div className="space-y-3 pt-2 border-t">
          <Label className="text-base font-semibold">수수료율 설정 (%)</Label>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="binaryOptionFee">바이너리 옵션</Label>
              <Input
                id="binaryOptionFee"
                type="number"
                step="0.1"
                min="0"
                max="100"
                value={formData.binaryOptionFee}
                onChange={(e) => setFormData({ ...formData, binaryOptionFee: parseFloat(e.target.value) || 0 })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cryptoFee">가상화폐</Label>
              <Input
                id="cryptoFee"
                type="number"
                step="0.1"
                min="0"
                max="100"
                value={formData.cryptoFee}
                onChange={(e) => setFormData({ ...formData, cryptoFee: parseFloat(e.target.value) || 0 })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stockFee">해외 주식</Label>
              <Input
                id="stockFee"
                type="number"
                step="0.1"
                min="0"
                max="100"
                value={formData.stockFee}
                onChange={(e) => setFormData({ ...formData, stockFee: parseFloat(e.target.value) || 0 })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="futuresFee">선물 거래</Label>
              <Input
                id="futuresFee"
                type="number"
                step="0.1"
                min="0"
                max="100"
                value={formData.futuresFee}
                onChange={(e) => setFormData({ ...formData, futuresFee: parseFloat(e.target.value) || 0 })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="forexFee">외환 거래</Label>
              <Input
                id="forexFee"
                type="number"
                step="0.1"
                min="0"
                max="100"
                value={formData.forexFee}
                onChange={(e) => setFormData({ ...formData, forexFee: parseFloat(e.target.value) || 0 })}
              />
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="status">상태</Label>
          <Select
            value={formData.status}
            onValueChange={(value) => setFormData({ ...formData, status: value as Referrer["status"] })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="활성">활성</SelectItem>
              <SelectItem value="비활성">비활성</SelectItem>
              <SelectItem value="대기">대기</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onCancel}>
            취소
          </Button>
          <Button type="submit">{referrer ? "추천인 업데이트" : "추천인 생성"}</Button>
        </DialogFooter>
      </form>
    </DialogContent>
  )
}
