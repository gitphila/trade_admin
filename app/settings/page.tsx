"use client"

import { useState } from "react"
import { Topbar } from "@/components/topbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { User, Bell, Shield, CreditCard, Users, Plus, Trash2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const teamMembers = [
  {
    id: 1,
    name: "John Doe",
    email: "john@company.com",
    role: "Admin",
    status: "Active",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@company.com",
    role: "Sales Manager",
    status: "Active",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: 3,
    name: "Mike Chen",
    email: "mike@company.com",
    role: "Sales Rep",
    status: "Active",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily@company.com",
    role: "Sales Rep",
    status: "Pending",
    avatar: "/placeholder.svg?height=32&width=32",
  },
]

export default function Settings() {
  const { toast } = useToast()
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    inApp: true,
    dealUpdates: true,
    taskReminders: true,
    weeklyReports: false,
  })

  const handleSave = () => {
    toast({
      title: "설정이 저장되었습니다",
      description: "설정이 성공적으로 업데이트되었습니다.",
    })
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar />

      <div className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">설정</h1>
          <p className="text-muted-foreground">계정 설정 및 환경설정 관리</p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              프로필
            </TabsTrigger>
            <TabsTrigger value="team" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              팀
            </TabsTrigger>
            <TabsTrigger value="billing" className="flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              결제
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              알림
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              보안
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>프로필 정보</CardTitle>
                <CardDescription>개인 정보 및 프로필 설정 업데이트</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src="/placeholder.svg?height=80&width=80" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div>
                    <Button variant="outline">사진 변경</Button>
                    <p className="text-sm text-muted-foreground mt-2">JPG, GIF 또는 PNG. 최대 1MB</p>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">이름</Label>
                    <Input id="firstName" defaultValue="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">성</Label>
                    <Input id="lastName" defaultValue="Doe" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">이메일</Label>
                  <Input id="email" type="email" defaultValue="john@company.com" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">직책</Label>
                  <Input id="title" defaultValue="Sales Manager" />
                </div>

                <Button onClick={handleSave}>변경사항 저장</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="team" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>팀 멤버</CardTitle>
                    <CardDescription>팀 멤버 및 역할 관리</CardDescription>
                  </div>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    사용자 초대
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>사용자</TableHead>
                      <TableHead>역할</TableHead>
                      <TableHead>상태</TableHead>
                      <TableHead>작업</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {teamMembers.map((member) => (
                      <TableRow key={member.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={member.avatar || "/placeholder.svg"} />
                              <AvatarFallback>
                                {member.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{member.name}</p>
                              <p className="text-sm text-muted-foreground">{member.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Select defaultValue={member.role.toLowerCase().replace(" ", "_")}>
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="admin">관리자</SelectItem>
                              <SelectItem value="sales_manager">영업 매니저</SelectItem>
                              <SelectItem value="sales_rep">영업 사원</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={
                              member.status === "Active"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }
                          >
                            {member.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="billing" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>현재 플랜</CardTitle>
                  <CardDescription>현재 Professional 플랜을 사용 중입니다</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>플랜</span>
                      <Badge>Professional</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>가격</span>
                      <span className="font-medium">$49/월</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>사용자</span>
                      <span>10명 중 4명</span>
                    </div>
                    <Button className="w-full">플랜 업그레이드</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>결제 방법</CardTitle>
                  <CardDescription>결제 정보 관리</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 border rounded-lg">
                      <CreditCard className="h-6 w-6" />
                      <div className="flex-1">
                        <p className="font-medium">•••• •••• •••• 4242</p>
                        <p className="text-sm text-muted-foreground">만료일 12/24</p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full">
                      결제 방법 업데이트
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>결제 내역</CardTitle>
                <CardDescription>이전 청구서 다운로드</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>날짜</TableHead>
                      <TableHead>금액</TableHead>
                      <TableHead>상태</TableHead>
                      <TableHead>청구서</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>2024년 12월 1일</TableCell>
                      <TableCell>$49.00</TableCell>
                      <TableCell>
                        <Badge className="bg-green-100 text-green-800">결제 완료</Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          다운로드
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>2024년 11월 1일</TableCell>
                      <TableCell>$49.00</TableCell>
                      <TableCell>
                        <Badge className="bg-green-100 text-green-800">결제 완료</Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          다운로드
                        </Button>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>알림 환경설정</CardTitle>
                <CardDescription>업데이트 알림 수신 방법 선택</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="text-sm font-medium">커뮤니케이션</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="email-notifications">이메일 알림</Label>
                        <p className="text-sm text-muted-foreground">이메일로 알림 수신</p>
                      </div>
                      <Switch
                        id="email-notifications"
                        checked={notifications.email}
                        onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, email: checked }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="sms-notifications">SMS 알림</Label>
                        <p className="text-sm text-muted-foreground">SMS로 알림 수신</p>
                      </div>
                      <Switch
                        id="sms-notifications"
                        checked={notifications.sms}
                        onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, sms: checked }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="in-app-notifications">앱 내 알림</Label>
                        <p className="text-sm text-muted-foreground">애플리케이션 내에서 알림 표시</p>
                      </div>
                      <Switch
                        id="in-app-notifications"
                        checked={notifications.inApp}
                        onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, inApp: checked }))}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-medium">영업 업데이트</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="deal-updates">거래 업데이트</Label>
                        <p className="text-sm text-muted-foreground">거래가 업데이트될 때 알림</p>
                      </div>
                      <Switch
                        id="deal-updates"
                        checked={notifications.dealUpdates}
                        onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, dealUpdates: checked }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="task-reminders">작업 리마인더</Label>
                        <p className="text-sm text-muted-foreground">예정된 작업 리마인더</p>
                      </div>
                      <Switch
                        id="task-reminders"
                        checked={notifications.taskReminders}
                        onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, taskReminders: checked }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="weekly-reports">주간 리포트</Label>
                        <p className="text-sm text-muted-foreground">영업 성과 주간 요약</p>
                      </div>
                      <Switch
                        id="weekly-reports"
                        checked={notifications.weeklyReports}
                        onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, weeklyReports: checked }))}
                      />
                    </div>
                  </div>
                </div>

                <Button onClick={handleSave}>환경설정 저장</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>비밀번호</CardTitle>
                <CardDescription>계정을 안전하게 보호하기 위해 비밀번호 업데이트</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current-password">현재 비밀번호</Label>
                  <Input id="current-password" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">새 비밀번호</Label>
                  <Input id="new-password" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">새 비밀번호 확인</Label>
                  <Input id="confirm-password" type="password" />
                </div>
                <Button>비밀번호 업데이트</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>2단계 인증</CardTitle>
                <CardDescription>계정에 추가 보안 계층 추가</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">인증 앱</p>
                    <p className="text-sm text-muted-foreground">
                      인증 앱을 사용하여 인증 코드 생성
                    </p>
                  </div>
                  <Button variant="outline">설정</Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">SMS 인증</p>
                    <p className="text-sm text-muted-foreground">SMS로 인증 코드 수신</p>
                  </div>
                  <Button variant="outline">설정</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>활성 세션</CardTitle>
                <CardDescription>기기 간 활성 세션 관리</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">현재 세션</p>
                      <p className="text-sm text-muted-foreground">Chrome on MacOS • San Francisco, CA</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">활성</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">모바일 앱</p>
                      <p className="text-sm text-muted-foreground">iPhone • 2시간 전 마지막 활동</p>
                    </div>
                    <Button variant="outline" size="sm">
                      취소
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
