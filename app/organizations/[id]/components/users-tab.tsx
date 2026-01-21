'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Users,
  MoreHorizontal,
  Edit,
  DollarSign,
  Lock,
  Unlock,
  UserCog,
  Ban,
  Trash2,
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { ko } from 'date-fns/locale'

type AdminUser = {
  id: number
  username: string
  email: string
  is_active: boolean
  role: string
  created_at: string
  last_login_at: string | null
  balance: number
}

interface UsersTabProps {
  allUsers: AdminUser[]
  isLoadingAllUsers: boolean
  totalUsers: number
  currentPage: number
  onLoadUsers: (page: number) => void
}

export function UsersTab({ 
  allUsers, 
  isLoadingAllUsers, 
  totalUsers, 
  currentPage, 
  onLoadUsers 
}: UsersTabProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>사용자 목록</CardTitle>
            <CardDescription>조직에 속한 모든 사용자</CardDescription>
          </div>
          <Button onClick={() => onLoadUsers(1)}>
            새로고침
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoadingAllUsers && allUsers.length === 0 ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center justify-between py-3">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-48" />
                </div>
                <Skeleton className="h-6 w-20" />
              </div>
            ))}
          </div>
        ) : allUsers.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64">
            <Users className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-lg font-medium">사용자가 없습니다</p>
            <p className="text-sm text-muted-foreground">
              아직 이 조직에 사용자가 없습니다
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="overflow-x-auto">
              <div className="rounded-md border">
                <table className="w-full min-w-[800px]">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-4 py-3 text-left text-sm font-medium whitespace-nowrap">사용자명</th>
                      <th className="px-4 py-3 text-left text-sm font-medium whitespace-nowrap">이메일</th>
                      <th className="px-4 py-3 text-left text-sm font-medium whitespace-nowrap">상태</th>
                      <th className="px-4 py-3 text-right text-sm font-medium whitespace-nowrap">잔액</th>
                      <th className="px-4 py-3 text-left text-sm font-medium whitespace-nowrap">가입일</th>
                      <th className="px-4 py-3 text-left text-sm font-medium whitespace-nowrap">최근 로그인</th>
                      <th className="px-4 py-3 text-center text-sm font-medium whitespace-nowrap">액션</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allUsers.map((user) => (
                      <tr key={user.id} className="border-b last:border-0 hover:bg-muted/50">
                        <td className="px-4 py-3">
                          <div className="font-medium whitespace-nowrap">{user.username}</div>
                          <div className="text-xs text-muted-foreground whitespace-nowrap">ID: {user.id}</div>
                        </td>
                        <td className="px-4 py-3 text-sm whitespace-nowrap">{user.email}</td>
                        <td className="px-4 py-3">
                          <Badge variant={user.is_active ? 'default' : 'secondary'}>
                            {user.is_active ? '활성' : '비활성'}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-right font-medium whitespace-nowrap">
                          ₩{user.balance.toLocaleString('ko-KR')}
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground whitespace-nowrap">
                          {formatDistanceToNow(new Date(user.created_at), {
                            addSuffix: true,
                            locale: ko,
                          })}
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground whitespace-nowrap">
                          {user.last_login_at
                            ? formatDistanceToNow(new Date(user.last_login_at), {
                                addSuffix: true,
                                locale: ko,
                              })
                            : '-'}
                        </td>
                        <td className="px-4 py-3">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>사용자 관리</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>
                                <Edit className="mr-2 h-4 w-4" />
                                정보 수정
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <DollarSign className="mr-2 h-4 w-4" />
                                잔액 관리
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>
                                <Lock className="mr-2 h-4 w-4" />
                                계정 잠금
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Ban className="mr-2 h-4 w-4" />
                                정지
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" />
                                삭제
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 페이지네이션 */}
            {totalUsers > 20 && (
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  총 {totalUsers}명 중 {(currentPage - 1) * 20 + 1}-
                  {Math.min(currentPage * 20, totalUsers)}명 표시
                </p>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onLoadUsers(currentPage - 1)}
                    disabled={currentPage === 1 || isLoadingAllUsers}
                  >
                    이전
                  </Button>
                  <span className="text-sm">
                    {currentPage} / {Math.ceil(totalUsers / 20)}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onLoadUsers(currentPage + 1)}
                    disabled={
                      currentPage >= Math.ceil(totalUsers / 20) || isLoadingAllUsers
                    }
                  >
                    다음
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
