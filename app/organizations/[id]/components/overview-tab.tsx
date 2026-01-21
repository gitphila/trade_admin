'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Users, Copy, Check, Edit, Plus } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { useState } from 'react'

type Organization = {
  id: number
  name: string
  code: string
  is_active: boolean
  created_at: string
  updated_at: string
  logo_url?: string
  admin_username?: string
  admin_email?: string
  max_users?: number
}

type Referrer = {
  id: number
  username: string
  email: string
  referral_code: string
  user_count: number
  commission_rates: {
    binary_option: number
    crypto_trading: number
    overseas_stock: number
    overseas_futures: number
    forex: number
  }
}

interface OverviewTabProps {
  organization: Organization
  referrers: Referrer[]
}

export function OverviewTab({ organization, referrers }: OverviewTabProps) {
  const { toast } = useToast()
  const [copiedCode, setCopiedCode] = useState(false)
  const [copiedReferralCode, setCopiedReferralCode] = useState<string | null>(null)

  const handleCopyCode = async () => {
    if (organization?.code) {
      try {
        await navigator.clipboard.writeText(organization.code)
        setCopiedCode(true)
        toast({
          title: '복사 완료',
          description: '업체 코드가 클립보드에 복사되었습니다.',
        })
        setTimeout(() => setCopiedCode(false), 2000)
      } catch (error) {
        toast({
          title: '복사 실패',
          description: '클립보드 복사에 실패했습니다.',
          variant: 'destructive',
        })
      }
    }
  }

  const handleCopyReferralCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code)
      setCopiedReferralCode(code)
      toast({
        title: '복사 완료',
        description: '추천인 코드가 클립보드에 복사되었습니다.',
      })
      setTimeout(() => setCopiedReferralCode(null), 2000)
    } catch (error) {
      toast({
        title: '복사 실패',
        description: '클립보드 복사에 실패했습니다.',
        variant: 'destructive',
      })
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        {/* 업체 관리자 정보 */}
        <Card>
          <CardHeader>
            <CardTitle>업체 관리자 정보</CardTitle>
            <CardDescription>업체 관리자 계정 정보입니다</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">아이디</p>
              <p className="text-base font-medium">{organization?.admin_username || '-'}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">이메일</p>
              <p className="text-base font-medium">{organization?.admin_email || '-'}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">업체 코드</p>
              <div className="flex items-center gap-2">
                <p className="text-base font-medium">{organization?.code || '-'}</p>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleCopyCode}
                >
                  {copiedCode ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 설정 정보 */}
        <Card>
          <CardHeader>
            <CardTitle>설정 정보</CardTitle>
            <CardDescription>업체 설정 정보입니다</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">최대 사용자 수</p>
              <p className="text-2xl font-bold">{organization?.max_users || 0}명</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 추천인 목록 */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>추천인 목록</CardTitle>
              <CardDescription>업체에 속한 추천인 목록입니다</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Edit className="mr-2 h-4 w-4" />
                수정하기
              </Button>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                추가하기
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {referrers.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64">
              <Users className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-lg font-medium">추천인이 없습니다</p>
              <p className="text-sm text-muted-foreground">
                아직 등록된 추천인이 없습니다
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px]">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="px-4 py-3 text-left text-sm font-medium whitespace-nowrap">아이디</th>
                    <th className="px-4 py-3 text-left text-sm font-medium whitespace-nowrap">이메일</th>
                    <th className="px-4 py-3 text-left text-sm font-medium whitespace-nowrap">추천인 코드</th>
                    <th className="px-4 py-3 text-center text-sm font-medium whitespace-nowrap">사용자 수</th>
                    <th className="px-4 py-3 text-center text-sm font-medium whitespace-nowrap">바이너리 옵션</th>
                    <th className="px-4 py-3 text-center text-sm font-medium whitespace-nowrap">가상화폐 거래</th>
                    <th className="px-4 py-3 text-center text-sm font-medium whitespace-nowrap">해외주식 거래</th>
                    <th className="px-4 py-3 text-center text-sm font-medium whitespace-nowrap">해외주식 선물</th>
                    <th className="px-4 py-3 text-center text-sm font-medium whitespace-nowrap">Forex 거래</th>
                  </tr>
                </thead>
                <tbody>
                  {referrers.map((referrer) => (
                    <tr key={referrer.id} className="border-b last:border-0 hover:bg-muted/50">
                      <td className="px-4 py-3 font-medium whitespace-nowrap">{referrer.username}</td>
                      <td className="px-4 py-3 text-sm whitespace-nowrap">{referrer.email}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Badge 
                            variant="outline" 
                            className="cursor-pointer hover:bg-muted transition-colors"
                            onClick={() => handleCopyReferralCode(referrer.referral_code)}
                          >
                            <span className="flex items-center gap-1">
                              {copiedReferralCode === referrer.referral_code ? (
                                <Check className="h-3 w-3 text-green-500" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                              {referrer.referral_code}
                            </span>
                          </Badge>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center font-medium whitespace-nowrap">
                        {referrer.user_count}명
                      </td>
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        {(referrer.commission_rates.binary_option * 100).toFixed(1)}%
                      </td>
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        {(referrer.commission_rates.crypto_trading * 100).toFixed(1)}%
                      </td>
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        {(referrer.commission_rates.overseas_stock * 100).toFixed(1)}%
                      </td>
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        {(referrer.commission_rates.overseas_futures * 100).toFixed(1)}%
                      </td>
                      <td className="px-4 py-3 text-center whitespace-nowrap">
                        {(referrer.commission_rates.forex * 100).toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
