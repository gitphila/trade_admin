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

export type Referrer = {
  id: string
  name: string
  email: string
  organizationId: string
  organizationName: string
  referralCode: string
  status: "활성" | "비활성" | "대기"
  avatar: string
  totalUsers: number
  totalRevenue: number
  commissionRate: number
  binaryOptionFee: number
  cryptoFee: number
  stockFee: number
  futuresFee: number
  forexFee: number
  createdAt: string
}
