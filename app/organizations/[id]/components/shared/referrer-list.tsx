"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Users } from "lucide-react"
import type { Referrer } from "./types"

type ReferrerListProps = {
  referrers: Referrer[]
  selectedReferrerId: number | null
  onSelectReferrer: (referrerId: number) => void
}

export function ReferrerList({ referrers, selectedReferrerId, onSelectReferrer }: ReferrerListProps) {
  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>추천인 목록</CardTitle>
        <CardDescription>추천인을 선택하세요</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <div className="max-h-[600px] overflow-y-auto">
          {referrers.length > 0 ? (
            referrers.map((referrer) => (
              <button
                key={referrer.id}
                onClick={() => onSelectReferrer(referrer.id)}
                className={cn(
                  "w-full px-6 py-4 text-left border-b hover:bg-muted/50 transition-colors",
                  selectedReferrerId === referrer.id && "bg-primary/10 border-l-4 border-l-primary"
                )}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>{referrer.username[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{referrer.username}</div>
                    <div className="text-sm text-muted-foreground font-mono truncate">
                      {referrer.referral_code}
                    </div>
                  </div>
                  <Badge variant="secondary" className="ml-auto">
                    <Users className="h-3 w-3 mr-1" />
                    {referrer.user_count}명
                  </Badge>
                </div>
              </button>
            ))
          ) : (
            <div className="py-12 text-center text-muted-foreground">
              <Users className="mx-auto h-8 w-8 mb-2 opacity-50" />
              <p className="text-sm">추천인이 없습니다</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
