"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Users } from "lucide-react"
import type { User } from "./types"

type MemberListProps = {
  members: User[]
  selectedMemberId: string | null
  onSelectMember: (memberId: string) => void
}

const getStatusColor = (status: User["status"]) => {
  const colors = {
    활성: "bg-green-100 text-green-800",
    비활성: "bg-gray-100 text-gray-800",
    정지: "bg-red-100 text-red-800",
  }
  return colors[status]
}

export function MemberList({ members, selectedMemberId, onSelectMember }: MemberListProps) {
  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>회원 목록</CardTitle>
        <CardDescription>회원을 선택하세요</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <div className="max-h-[600px] overflow-y-auto">
          {members.length > 0 ? (
            members.map((member) => (
              <button
                key={member.id}
                onClick={() => onSelectMember(member.id)}
                className={cn(
                  "w-full px-6 py-4 text-left border-b hover:bg-muted/50 transition-colors",
                  selectedMemberId === member.id && "bg-primary/10 border-l-4 border-l-primary"
                )}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>{member.username[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="font-medium truncate">{member.username}</div>
                      <Badge className={getStatusColor(member.status)}>{member.status}</Badge>
                    </div>
                    <div className="text-sm text-muted-foreground truncate">{member.email}</div>
                  </div>
                </div>
              </button>
            ))
          ) : (
            <div className="py-12 text-center text-muted-foreground">
              <Users className="mx-auto h-8 w-8 mb-2 opacity-50" />
              <p className="text-sm">회원이 없습니다</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
