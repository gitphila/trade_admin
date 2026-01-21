// 공통 타입 정의

export type Referrer = {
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

export type User = {
  id: string
  username: string
  name: string
  email: string
  status: "활성" | "비활성" | "정지"
  balance: number
  totalDeposit: number
  totalWithdraw: number
  transactionCount: number
  joinedAt: string
  lastLogin: string
}

export type Transaction = {
  id: string
  userId: string
  userName: string
  type: "바이너리옵션" | "가상화폐" | "해외주식" | "선물거래" | "외환거래"
  symbol: string
  tradeType: "매수" | "매도"
  amount: number
  profit: number
  fee: number
  status: "체결" | "미체결" | "취소"
  entryPrice: number
  exitPrice: number
  leverage?: number
  createdAt: string
  description: string
}

export type DailyProfit = {
  id: string
  userId: string
  date: string
  totalTrades: number
  totalAmount: number
  totalProfit: number
  totalFee: number
  netProfit: number
  binaryOptionProfit: number
  cryptoProfit: number
  stockProfit: number
  futuresProfit: number
  forexProfit: number
}

export type MemberTotalProfit = {
  id: string
  userId: string
  userName: string
  totalTrades: number
  totalAmount: number
  totalProfit: number
  totalFee: number
  netProfit: number
  winRate: number
  avgProfit: number
  binaryOptionProfit: number
  cryptoProfit: number
  stockProfit: number
  futuresProfit: number
  forexProfit: number
}

export type ActivityLog = {
  id: string
  userId: string
  timestamp: string
  action: "로그인" | "로그아웃" | "입금" | "출금" | "거래" | "회원가입" | "정보수정"
  details: string
  ipAddress?: string
}
