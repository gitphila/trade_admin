'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function SettingsTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>조직 설정</CardTitle>
        <CardDescription>조직 설정을 관리합니다</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center h-64 text-muted-foreground">
          아직 미정입니다.
        </div>
      </CardContent>
    </Card>
  )
}
