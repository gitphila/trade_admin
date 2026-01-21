# 백엔드 API 데이터 요구사항

이 문서는 프론트엔드 관리자 페이지에서 필요한 모든 백엔드 API 데이터 구조를 페이지별로 정리한 문서입니다.

---

## 1. 로그인 페이지 (`/login`)

### 1.1 로그인 API
**엔드포인트**: `POST /api/v1/auth/login`

**요청 데이터**:
```typescript
{
  username: string      // 사용자명
  password: string      // 비밀번호
}
```

**응답 데이터**:
```typescript
{
  access_token: string          // JWT 액세스 토큰
  refresh_token: string         // JWT 리프레시 토큰
  token_type: "bearer"          // 토큰 타입
  user: {
    id: number
    username: string
    email: string
    role: "master" | "admin" | "user"
  }
}
```

---

## 2. 대시보드 페이지 (`/`)

### 2.1 전체 조직 목록 조회
**엔드포인트**: `GET /api/v1/admin/organizations`

**쿼리 파라미터**:
```typescript
{
  page?: number          // 페이지 번호 (기본값: 1)
  page_size?: number     // 페이지당 항목 수 (기본값: 20)
  is_active?: boolean    // 활성 상태 필터
  search?: string        // 검색어 (이름, 코드)
}
```

**응답 데이터**:
```typescript
{
  total: number              // 전체 항목 수
  page: number              // 현재 페이지
  page_size: number         // 페이지당 항목 수
  total_pages: number       // 전체 페이지 수
  items: OrganizationListItem[]
}

type OrganizationListItem = {
  id: number
  name: string
  code: string
  logo_url?: string
  is_active: boolean
  max_users: number
  active_promotions_count: number
  created_at: string        // ISO 8601 형식
  updated_at: string        // ISO 8601 형식
}
```

### 2.2 조직별 통계 정보
**엔드포인트**: `GET /api/v1/admin/organizations/{organization_id}/statistics`

**응답 데이터**:
```typescript
{
  organization_id: number
  organization_name: string
  total_users: number           // 총 사용자 수
  active_users: number          // 활성 사용자 수
  total_balance: number         // 총 잔액
  total_transactions: number    // 총 거래 수
  total_promotions: number      // 총 프로모션 수
  active_promotions: number     // 활성 프로모션 수
  total_referrers?: number      // 총 추천인 수
  monthly_transaction_amount?: number  // 월간 거래액
}
```

---

## 3. 조직 상세 페이지 (`/organizations/[id]`)

### 3.1 조직 상세 정보
**엔드포인트**: `GET /api/v1/admin/organizations/{organization_id}`

**응답 데이터**:
```typescript
{
  id: number
  name: string
  code: string
  description?: string
  logo_url?: string
  website_url?: string
  is_active: boolean
  admin_user_id?: number
  admin_username?: string       // 추가: 관리자 사용자명
  admin_email?: string          // 추가: 관리자 이메일
  email?: string
  telegram_chat_id?: string
  phone_number?: string
  max_users: number
  fee_rate: number              // 수수료율
  created_at: string
  updated_at: string
}
```

### 3.2 조직 통계 정보
동일: 2.2 참조

### 3.3 조직 소속 사용자 목록
**엔드포인트**: `GET /api/v1/admin/organizations/{organization_id}/users`

**쿼리 파라미터**:
```typescript
{
  page?: number
  page_size?: number
  status_filter?: "active" | "inactive" | "suspended" | "locked" | "pending"
  search?: string          // 사용자명, 이메일로 검색
}
```

**응답 데이터**:
```typescript
{
  total: number
  page: number
  page_size: number
  total_pages: number
  items: AdminUser[]
}

type AdminUser = {
  id: number
  username: string
  email: string
  role: "master" | "admin" | "user"
  status: "active" | "inactive" | "suspended" | "locked" | "pending"
  balance: number
  organization_id: number
  is_email_verified: boolean
  last_login?: string
  created_at: string
  is_active: boolean        // 활성 상태 (status === "active")
  last_login_at: string | null
}
```

### 3.4 조직 소속 추천인 목록
**엔드포인트**: `GET /api/v1/admin/organizations/{organization_id}/referrers`

**응답 데이터**:
```typescript
{
  total: number
  items: Referrer[]
}

type Referrer = {
  id: number
  username: string
  email: string
  referral_code: string
  user_count: number        // 추천한 사용자 수
  commission_rates: {
    binary_option: number   // 바이너리 옵션 수수료율 (0~1)
    crypto_trading: number  // 가상화폐 거래 수수료율
    overseas_stock: number  // 해외주식 거래 수수료율
    overseas_futures: number // 해외주식 선물 수수료율
    forex: number           // Forex 거래 수수료율
  }
}
```

### 3.5 조직 거래 내역 (기본)
**엔드포인트**: `GET /api/v1/admin/organizations/{organization_id}/transactions`

**쿼리 파라미터**:
```typescript
{
  referrer_id?: number     // 추천인 ID 필터
  user_id?: string         // 사용자 ID 필터
  date_from?: string       // 시작 날짜 (YYYY-MM-DD)
  date_to?: string         // 종료 날짜 (YYYY-MM-DD)
  page?: number
  page_size?: number
}
```

**응답 데이터**:
```typescript
{
  total: number
  page: number
  page_size: number
  total_pages: number
  items: Transaction[]
}

type Transaction = {
  id: string
  user_id: string
  user_name: string
  type: "바이너리옵션" | "가상화폐" | "해외주식" | "선물거래" | "외환거래"
  symbol: string            // 거래 심볼 (예: BTCUSD, AAPL, EURUSD)
  trade_type: "매수" | "매도"
  amount: number            // 거래 금액
  profit: number            // 손익
  fee: number               // 수수료
  status: "체결" | "미체결" | "취소"
  entry_price: number       // 진입 가격
  exit_price: number        // 체결 가격
  leverage?: number         // 레버리지 (옵션)
  created_at: string        // 거래 시각 (ISO 8601)
  description: string       // 거래 설명
}
```

### 3.6 일별 전회원 손익 집계
**엔드포인트**: `GET /api/v1/admin/organizations/{organization_id}/daily-profit/total`

**쿼리 파라미터**:
```typescript
{
  date_from?: string       // 시작 날짜 (YYYY-MM-DD)
  date_to?: string         // 종료 날짜 (YYYY-MM-DD)
}
```

**응답 데이터**:
```typescript
{
  items: DailyTotalProfit[]
}

type DailyTotalProfit = {
  date: string              // YYYY-MM-DD
  total_users: number       // 거래한 총 사용자 수
  total_trades: number      // 총 거래 횟수
  total_amount: number      // 총 거래 금액
  total_profit: number      // 총 손익
  total_fee: number         // 총 수수료
  net_profit: number        // 순손익 (profit - fee)
  binary_option_profit: number   // 바이너리 옵션 손익
  crypto_profit: number          // 가상화폐 손익
  stock_profit: number           // 해외주식 손익
  futures_profit: number         // 선물 거래 손익
  forex_profit: number           // 외환 거래 손익
}
```

### 3.7 회원별 일별 손익
**엔드포인트**: `GET /api/v1/admin/organizations/{organization_id}/daily-profit/member`

**쿼리 파라미터**:
```typescript
{
  referrer_id?: number     // 추천인 ID 필터
  user_id?: string         // 사용자 ID 필터 (필수)
  date_from?: string
  date_to?: string
}
```

**응답 데이터**:
```typescript
{
  user_id: string
  user_name: string
  items: DailyProfit[]
}

type DailyProfit = {
  id: string
  user_id: string
  date: string              // YYYY-MM-DD
  total_trades: number      // 거래 횟수
  total_amount: number      // 거래 금액
  total_profit: number      // 손익
  total_fee: number         // 수수료
  net_profit: number        // 순손익
  binary_option_profit: number
  crypto_profit: number
  stock_profit: number
  futures_profit: number
  forex_profit: number
}
```

### 3.8 회원별 총손익
**엔드포인트**: `GET /api/v1/admin/organizations/{organization_id}/total-profit/member`

**쿼리 파라미터**:
```typescript
{
  referrer_id?: number     // 추천인 ID 필터
  user_id?: string         // 사용자 ID 필터
  date_from?: string
  date_to?: string
}
```

**응답 데이터**:
```typescript
{
  items: MemberTotalProfit[]
}

type MemberTotalProfit = {
  user_id: string
  user_name: string
  total_trades: number
  total_amount: number
  total_profit: number
  total_fee: number
  net_profit: number
  binary_option_profit: number
  crypto_profit: number
  stock_profit: number
  futures_profit: number
  forex_profit: number
  win_rate: number          // 승률 (%)
  avg_profit_per_trade: number  // 평균 거래당 손익
}
```

### 3.9 회원 활동 기록
**엔드포인트**: `GET /api/v1/admin/organizations/{organization_id}/member-history`

**쿼리 파라미터**:
```typescript
{
  referrer_id?: number
  user_id?: string
  date_from?: string
  date_to?: string
  activity_type?: "login" | "deposit" | "withdraw" | "transaction" | "registration"
  page?: number
  page_size?: number
}
```

**응답 데이터**:
```typescript
{
  total: number
  page: number
  page_size: number
  total_pages: number
  items: MemberHistory[]
}

type MemberHistory = {
  id: string
  user_id: string
  user_name: string
  activity_type: "login" | "deposit" | "withdraw" | "transaction" | "registration"
  description: string       // 활동 설명
  amount?: number           // 금액 (해당하는 경우)
  ip_address?: string       // IP 주소
  device_info?: string      // 디바이스 정보
  created_at: string        // 활동 시각
}
```

### 3.10 추천인별 회원 목록
**엔드포인트**: `GET /api/v1/admin/referrers/{referrer_id}/members`

**응답 데이터**:
```typescript
{
  items: User[]
}

type User = {
  id: string
  username: string
  name: string
  email: string
  status: "활성" | "비활성" | "정지"
  balance: number
  total_deposit: number     // 총 입금액
  total_withdraw: number    // 총 출금액
  transaction_count: number // 거래 횟수
  joined_at: string
  last_login: string
}
```

---

## 4. 추천인 관리 페이지 (`/referrer-management`)

### 4.1 전체 추천인 목록
**엔드포인트**: `GET /api/v1/admin/referrers`

**쿼리 파라미터**:
```typescript
{
  organization_id?: number  // 업체 ID 필터
  status?: "활성" | "비활성" | "대기"
  sort_by?: "org" | "name" | "users" | "revenue"
  sort_order?: "asc" | "desc"
  search?: string           // 이름, 이메일, 전화번호로 검색
  page?: number
  page_size?: number
}
```

**응답 데이터**:
```typescript
{
  total: number
  page: number
  page_size: number
  total_pages: number
  items: ReferrerDetail[]
}

type ReferrerDetail = {
  id: string
  name: string
  email: string
  phone: string
  organization_id: string
  organization_name: string
  referral_code: string
  status: "활성" | "비활성" | "대기"
  avatar: string            // 프로필 이미지 URL
  total_users: number       // 총 가입자 수
  total_revenue: number     // 총 매출
  commission_rate: number   // 커미션율 (%)
  binary_option_fee: number // 바이너리 옵션 수수료율 (%)
  crypto_fee: number        // 가상화폐 수수료율 (%)
  stock_fee: number         // 해외주식 수수료율 (%)
  futures_fee: number       // 선물거래 수수료율 (%)
  forex_fee: number         // 외환거래 수수료율 (%)
  created_at: string
  notes?: string            // 메모
}
```

### 4.2 추천인 생성
**엔드포인트**: `POST /api/v1/admin/referrers`

**요청 데이터**:
```typescript
{
  name: string
  email: string
  phone?: string
  organization_id: string
  referral_code?: string    // 선택 (자동 생성 가능)
  binary_option_fee: number
  crypto_fee: number
  stock_fee: number
  futures_fee: number
  forex_fee: number
  notes?: string
}
```

**응답 데이터**: `ReferrerDetail` 참조

### 4.3 추천인 수정
**엔드포인트**: `PATCH /api/v1/admin/referrers/{referrer_id}`

**요청 데이터**: 4.2 요청 데이터와 동일 (모든 필드 선택적)

**응답 데이터**: `ReferrerDetail` 참조

### 4.4 추천인 삭제
**엔드포인트**: `DELETE /api/v1/admin/referrers/{referrer_id}`

**응답 데이터**:
```typescript
{
  message: string
  referrer_id: string
}
```

---

## 5. 추천인 상세 페이지 (`/referrers/[id]`)

### 5.1 추천인 상세 정보
**엔드포인트**: `GET /api/v1/admin/referrers/{referrer_id}`

**응답 데이터**: `ReferrerDetail` 참조 (4.1)

### 5.2 추천인 소속 회원 목록
**엔드포인트**: `GET /api/v1/admin/referrers/{referrer_id}/members`

**응답 데이터**: 3.10 참조

### 5.3 추천인 소속 회원 거래 내역
**엔드포인트**: `GET /api/v1/admin/referrers/{referrer_id}/transactions`

**쿼리 파라미터**: 3.5와 동일

**응답 데이터**: 3.5와 동일

### 5.4 추천인 소속 회원 일별 손익
**엔드포인트**: `GET /api/v1/admin/referrers/{referrer_id}/daily-profit`

**쿼리 파라미터**: 3.7과 동일

**응답 데이터**: 3.7과 동일

### 5.5 추천인 일별 전회원 손익 집계
**엔드포인트**: `GET /api/v1/admin/referrers/{referrer_id}/daily-profit/total`

**쿼리 파라미터**: 3.6과 동일

**응답 데이터**: 3.6과 동일

### 5.6 추천인 소속 회원별 총손익
**엔드포인트**: `GET /api/v1/admin/referrers/{referrer_id}/total-profit/members`

**쿼리 파라미터**: 3.8과 동일

**응답 데이터**: 3.8과 동일

### 5.7 추천인 소속 회원 활동 기록
**엔드포인트**: `GET /api/v1/admin/referrers/{referrer_id}/member-history`

**쿼리 파라미터**: 3.9와 동일

**응답 데이터**: 3.9와 동일

---

## 6. 정산 내역 페이지 (`/settlements`)

### 6.1 정산 내역 조회
**엔드포인트**: `GET /api/v1/admin/settlements`

**쿼리 파라미터**:
```typescript
{
  organization_id?: string  // 업체 ID 필터 (전체: "all")
  referrer_id?: string      // 추천인 ID 필터 (전체: "all")
  date_from: string         // 시작 날짜 (YYYY-MM-DD) 필수
  date_to: string           // 종료 날짜 (YYYY-MM-DD) 필수
  search?: string           // 업체명, 추천인명, 사용자명으로 검색
  page?: number
  page_size?: number
}
```

**응답 데이터**:
```typescript
{
  total: number
  page: number
  page_size: number
  total_pages: number
  summary: {
    total_members: number       // 총 회원 수
    total_transactions: number  // 총 거래 횟수
    total_amount_krw: number    // 총 거래액 (KRW)
    total_amount_usd: number    // 총 거래액 (USD)
    net_profit_krw: number      // 총 순익 (KRW)
    total_fee_krw: number       // 총 수수료 (KRW)
  }
  items: Settlement[]
}

type Settlement = {
  organization_id: string
  organization_name: string     // 업체명 (예: 업체명1)
  referrer_id: string
  referrer_name: string         // 추천인명 (예: 추천인1)
  user_id: string
  user_name: string             // 사용자명
  total_amount_usd: number      // 총 거래액 (USD)
  total_fee_usd: number         // 총 수수료 (USD)
  transaction_count: number     // 거래 횟수
  settlement_date: string       // 정산일
}
```

### 6.2 개별 거래 내역 (정산용)
**엔드포인트**: `GET /api/v1/admin/settlements/transactions`

**쿼리 파라미터**: 6.1과 유사

**응답 데이터**:
```typescript
{
  total: number
  items: SettlementTransaction[]
}

type SettlementTransaction = {
  id: string
  organization_name: string     // 업체명 (game_type)
  category: "입금" | "출금"
  krw: number                   // 금액 (KRW)
  usdc: number                  // 금액 (USDC)
  status: "완료" | "입금" | "출금"
  sender: string                // 추천인명
  user_name: string             // 사용자명
  tx_hash: string               // 트랜잭션 해시
  created_at: string            // 거래 시각
}
```

---

## 7. 통합 페이지 (`/integrations`)

### 7.1 통합 목록 조회
**엔드포인트**: `GET /api/v1/admin/integrations`

**응답 데이터**:
```typescript
{
  items: Integration[]
}

type Integration = {
  id: number
  name: string                  // 통합 이름 (예: Slack, Gmail)
  description: string           // 설명
  icon: string                  // 아이콘 이름
  connected: boolean            // 연결 여부
  category: string              // 카테고리
  config?: Record<string, any>  // 통합별 설정
}
```

### 7.2 통합 연결/해제
**엔드포인트**: `POST /api/v1/admin/integrations/{integration_id}/toggle`

**요청 데이터**:
```typescript
{
  enabled: boolean
  config?: Record<string, any>
}
```

**응답 데이터**: `Integration` 참조

---

## 8. 설정 페이지 (`/settings`)

### 8.1 현재 사용자 프로필 조회
**엔드포인트**: `GET /api/v1/admin/profile`

**응답 데이터**:
```typescript
{
  id: number
  username: string
  email: string
  first_name?: string
  last_name?: string
  title?: string                // 직책
  avatar_url?: string
  role: "master" | "admin" | "user"
  organization_id?: number
  created_at: string
  last_login: string
}
```

### 8.2 프로필 업데이트
**엔드포인트**: `PATCH /api/v1/admin/profile`

**요청 데이터**:
```typescript
{
  first_name?: string
  last_name?: string
  email?: string
  title?: string
  avatar_url?: string
}
```

**응답 데이터**: 8.1과 동일

### 8.3 비밀번호 변경
**엔드포인트**: `POST /api/v1/admin/profile/change-password`

**요청 데이터**:
```typescript
{
  current_password: string
  new_password: string
  confirm_password: string
}
```

**응답 데이터**:
```typescript
{
  message: string
}
```

### 8.4 팀 멤버 목록 조회
**엔드포인트**: `GET /api/v1/admin/team-members`

**응답 데이터**:
```typescript
{
  items: TeamMember[]
}

type TeamMember = {
  id: number
  name: string
  email: string
  role: string                  // 역할 (Admin, Sales Manager, Sales Rep)
  status: "Active" | "Pending" | "Inactive"
  avatar: string
  created_at: string
}
```

### 8.5 팀 멤버 초대
**엔드포인트**: `POST /api/v1/admin/team-members/invite`

**요청 데이터**:
```typescript
{
  email: string
  role: string
}
```

**응답 데이터**: `TeamMember` 참조

### 8.6 알림 설정 조회
**엔드포인트**: `GET /api/v1/admin/notification-settings`

**응답 데이터**:
```typescript
{
  email: boolean
  sms: boolean
  in_app: boolean
  deal_updates: boolean
  task_reminders: boolean
  weekly_reports: boolean
}
```

### 8.7 알림 설정 업데이트
**엔드포인트**: `PATCH /api/v1/admin/notification-settings`

**요청 데이터**: 8.6과 동일

**응답 데이터**: 8.6과 동일

---

## 9. 공통 데이터 구조

### 9.1 페이지네이션 응답
모든 목록 API는 다음과 같은 페이지네이션 구조를 사용합니다:

```typescript
{
  total: number              // 전체 항목 수
  page: number              // 현재 페이지 (1부터 시작)
  page_size: number         // 페이지당 항목 수
  total_pages: number       // 전체 페이지 수
  items: T[]                // 실제 데이터 배열
}
```

### 9.2 에러 응답
모든 API 에러는 다음과 같은 구조를 사용합니다:

```typescript
{
  detail: string | {
    message: string
    error_code?: string
    fields?: Record<string, string[]>
  }
}
```

**HTTP 상태 코드**:
- `200`: 성공
- `201`: 생성 성공
- `400`: 잘못된 요청
- `401`: 인증 실패
- `403`: 권한 없음
- `404`: 리소스를 찾을 수 없음
- `422`: 유효성 검사 실패
- `500`: 서버 오류

### 9.3 날짜/시간 형식
- 모든 날짜/시간 필드는 **ISO 8601 형식**을 사용합니다
- 예: `2026-01-19T14:30:00Z` (UTC 기준)
- 날짜만 표현할 경우: `2026-01-19`

### 9.4 통화 금액
- 모든 금액 필드는 **숫자(number) 타입**으로 표현됩니다
- KRW: 원 단위 (예: 1000000 = 백만원)
- USD/USDC: 달러 단위 (예: 1234.56)

---

## 10. 인증 및 권한

### 10.1 인증 방식
- 모든 API 요청은 **JWT Bearer Token**을 사용하여 인증합니다
- 헤더: `Authorization: Bearer {access_token}`

### 10.2 권한 레벨
```typescript
type Role = "master" | "admin" | "user"
```

- **master**: 모든 조직 및 사용자 관리 가능
- **admin**: 자신이 속한 조직 내 사용자 관리 가능
- **user**: 제한된 권한 (조회만 가능)

### 10.3 토큰 갱신
**엔드포인트**: `POST /api/v1/auth/refresh`

**요청 데이터**:
```typescript
{
  refresh_token: string
}
```

**응답 데이터**:
```typescript
{
  access_token: string
  refresh_token: string
  token_type: "bearer"
}
```

---

## 11. 추가 필요 API

현재 프론트엔드에 구현되어 있지만 위에서 명시하지 않은 API들:

### 11.1 조직 생성
**엔드포인트**: `POST /api/v1/admin/organizations`

**요청 데이터**:
```typescript
{
  name: string
  code: string
  description?: string
  logo_url?: string
  website_url?: string
  email?: string
  phone_number?: string
  max_users: number
  fee_rate: number
}
```

### 11.2 조직 수정
**엔드포인트**: `PATCH /api/v1/admin/organizations/{organization_id}`

**요청 데이터**: 11.1과 동일 (모든 필드 선택적)

### 11.3 조직 활성화/비활성화
**엔드포인트**: `POST /api/v1/admin/organizations/{organization_id}/toggle-status`

**요청 데이터**:
```typescript
{
  is_active: boolean
}
```

### 11.4 사용자 상태 변경
**엔드포인트**: `PATCH /api/v1/admin/users/{user_id}/status`

**요청 데이터**:
```typescript
{
  status: "active" | "inactive" | "suspended" | "locked" | "pending"
  reason?: string
  suspended_until?: string
}
```

### 11.5 사용자 잔액 관리
**엔드포인트**: `PATCH /api/v1/admin/users/{user_id}/balance`

**요청 데이터**:
```typescript
{
  amount: number            // 양수: 증가, 음수: 감소
  reason: string
}
```

### 11.6 사용자 계정 잠금 해제
**엔드포인트**: `POST /api/v1/admin/users/{user_id}/unlock`

**응답 데이터**:
```typescript
{
  message: string
  user_id: number
  username: string
}
```

### 11.7 사용자 삭제
**엔드포인트**: `DELETE /api/v1/admin/users/{user_id}`

**쿼리 파라미터**:
```typescript
{
  permanent?: boolean       // true: 영구 삭제, false: 소프트 삭제
}
```

---

## 12. 요약

### 총 API 엔드포인트 수: **약 35개**

### 페이지별 주요 API:
1. **로그인**: 1개
2. **대시보드**: 2개 (조직 목록, 조직별 통계)
3. **조직 상세**: 10개 (상세정보, 통계, 사용자, 추천인, 거래내역, 손익 등)
4. **추천인 관리**: 4개 (목록, 생성, 수정, 삭제)
5. **추천인 상세**: 7개 (상세정보, 회원, 거래, 손익 등)
6. **정산 내역**: 2개 (정산 조회, 거래 내역)
7. **통합**: 2개 (목록, 토글)
8. **설정**: 7개 (프로필, 비밀번호, 팀, 알림 등)

### 필수 구현 우선순위:
1. **인증**: 로그인, 토큰 갱신
2. **조직 관리**: 목록, 상세, 통계
3. **사용자 관리**: 목록, 상태 변경, 잔액 관리
4. **추천인 관리**: CRUD 전체
5. **거래/손익 데이터**: 거래 내역, 일별 손익, 총손익
6. **정산**: 정산 내역 조회

---

## 참고 사항

1. **lib/admin.ts** 파일에 일부 API 함수가 이미 구현되어 있으므로 참고하시기 바랍니다.
2. 모든 날짜는 **ISO 8601 형식** (UTC 기준)을 사용합니다.
3. **페이지네이션**은 1부터 시작하는 페이지 번호를 사용합니다.
4. **검색 기능**은 부분 일치(partial match)를 지원해야 합니다.
5. **필터 기능**은 여러 조건을 동시에 적용할 수 있어야 합니다.

---

이 문서는 프론트엔드 개발을 기준으로 작성되었으며, 백엔드 개발 시 참고하여 API를 구현하시기 바랍니다.
