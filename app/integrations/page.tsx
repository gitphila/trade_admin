import { Topbar } from "@/components/topbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Slack, Calendar, Mail, Zap, Github, Chrome, Database, MessageSquare } from "lucide-react"

const integrations = [
  {
    id: 1,
    name: "Slack",
    description: "Slack 채널에서 직접 알림 및 업데이트 받기",
    icon: Slack,
    connected: true,
    category: "커뮤니케이션",
  },
  {
    id: 2,
    name: "Google Calendar",
    description: "Google 캘린더와 회의 및 약속 동기화",
    icon: Calendar,
    connected: true,
    category: "생산성",
  },
  {
    id: 3,
    name: "HubSpot",
    description: "HubSpot CRM과 연락처 및 거래 동기화",
    icon: Database,
    connected: false,
    category: "CRM",
  },
  {
    id: 4,
    name: "Zapier",
    description: "Zapier 자동화를 통해 5000개 이상의 앱과 연결",
    icon: Zap,
    connected: false,
    category: "자동화",
  },
  {
    id: 5,
    name: "Gmail",
    description: "이메일 열람 추적 및 이메일 대화 동기화",
    icon: Mail,
    connected: true,
    category: "이메일",
  },
  {
    id: 6,
    name: "GitHub",
    description: "개발 작업을 고객 거래 및 프로젝트와 연결",
    icon: Github,
    connected: false,
    category: "개발",
  },
  {
    id: 7,
    name: "Chrome Extension",
    description: "브라우저에서 직접 CRM 데이터 접근",
    icon: Chrome,
    connected: false,
    category: "브라우저",
  },
  {
    id: 8,
    name: "Microsoft Teams",
    description: "Microsoft Teams를 사용하여 팀과 협업",
    icon: MessageSquare,
    connected: false,
    category: "커뮤니케이션",
  },
]

const categories = ["전체", "커뮤니케이션", "생산성", "CRM", "자동화", "이메일", "개발", "브라우저"]

export default function Integrations() {
  return (
    <div className="flex flex-col min-h-screen">
      <Topbar />

      <div className="flex-1 p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">통합</h1>
          <p className="text-muted-foreground">좋아하는 도구를 연결하고 워크플로우를 간소화하세요</p>
        </div>

        {/* Search and Filter */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input placeholder="통합 검색..." className="pl-10" />
          </div>
          <div className="flex gap-2">
            {categories.map((category) => (
              <Button key={category} variant={category === "전체" ? "default" : "outline"} size="sm">
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Integration Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {integrations.map((integration) => (
            <Card key={integration.id} className="relative">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <integration.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{integration.name}</CardTitle>
                      <Badge variant="secondary" className="text-xs">
                        {integration.category}
                      </Badge>
                    </div>
                  </div>
                  {integration.connected && <Badge className="bg-green-100 text-green-800">연결됨</Badge>}
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">{integration.description}</CardDescription>
                <Button className="w-full" variant={integration.connected ? "outline" : "default"}>
                  {integration.connected ? "관리" : "연결"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Popular Integrations */}
        <Card>
          <CardHeader>
            <CardTitle>인기 통합</CardTitle>
            <CardDescription>영업 팀에서 가장 많이 사용하는 통합</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <Slack className="h-8 w-8 text-purple-600" />
                <div>
                  <p className="font-medium">Slack</p>
                  <p className="text-sm text-muted-foreground">95%의 팀이 사용</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <Calendar className="h-8 w-8 text-blue-600" />
                <div>
                  <p className="font-medium">Google Calendar</p>
                  <p className="text-sm text-muted-foreground">87%의 팀이 사용</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <Mail className="h-8 w-8 text-red-600" />
                <div>
                  <p className="font-medium">Gmail</p>
                  <p className="text-sm text-muted-foreground">78%의 팀이 사용</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
