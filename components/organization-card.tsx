'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Building2, Users, TrendingUp, Calendar, MoreVertical } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
// TODO: 백엔드 연결 시 복원
// import { OrganizationListItem, OrganizationStatistics } from '@/lib/admin'

// 임시 타입 정의
type OrganizationListItem = {
  id: number
  name: string
  code: string
  is_active: boolean
  created_at: string
  updated_at: string
  logo_url?: string
  active_promotions_count?: number
}

type OrganizationStatistics = {
  organization_id: number
  total_users: number
  active_users: number
  total_balance: number
  total_transactions: number
  total_promotions?: number
  active_promotions?: number
  total_referrers?: number
}

interface OrganizationCardProps {
  organization: OrganizationListItem
  statistics?: OrganizationStatistics
  onViewDetails?: () => void
  onEdit?: () => void
  onToggleStatus?: () => void
}

export function OrganizationCard({
  organization,
  statistics,
  onViewDetails,
  onEdit,
  onToggleStatus,
}: OrganizationCardProps) {
  return (
    <Card 
      className="hover:shadow-lg transition-shadow cursor-pointer"
      onClick={onViewDetails}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div className="flex items-center space-x-3">
          {organization.logo_url ? (
            <img
              src={organization.logo_url}
              alt={organization.name}
              className="w-12 h-12 rounded-lg object-cover"
            />
          ) : (
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
          )}
          <div>
            <CardTitle className="text-lg">{organization.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{organization.code}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={organization.is_active ? 'default' : 'secondary'}>
            {organization.is_active ? '활성' : '비활성'}
          </Badge>
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem 
                onClick={(e) => {
                  e.stopPropagation()
                  onViewDetails?.()
                }}
              >
                상세 보기
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={(e) => {
                  e.stopPropagation()
                  onEdit?.()
                }}
              >
                수정
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={(e) => {
                  e.stopPropagation()
                  onToggleStatus?.()
                }}
              >
                {organization.is_active ? '비활성화' : '활성화'}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">사용자</p>
              <p className="text-sm font-medium">
                {statistics ? `${statistics.active_users}/${statistics.total_users}` : '-'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">추천인</p>
              <p className="text-sm font-medium">
                {statistics ? statistics.total_referrers || 0 : '-'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">생성일</p>
              <p className="text-sm font-medium">
                {new Date(organization.created_at).toLocaleDateString('ko-KR', {
                  year: 'numeric',
                  month: '2-digit',
                  day: '2-digit',
                })}
              </p>
            </div>
          </div>
        </div>
        {statistics && (
          <div className="pt-4 border-t space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">총 거래 금액</span>
              <span className="text-xl font-bold">
                ₩{statistics.total_balance.toLocaleString('ko-KR')}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">거래 수</span>
              <span className="text-base font-semibold">
                {statistics.total_transactions.toLocaleString('ko-KR')}
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
