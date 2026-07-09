export type AssetStatus =
  | 'COMPRA_FORTE'
  | 'VENDA_FORTE'
  | 'OBSERVACAO'
  | 'NEUTRO'

export type Asset = {
  ticker: string
  name: string
  market: string
  price: number
  score: number
  status: AssetStatus
  weeklyTrend: 'ALTA' | 'BAIXA' | 'LATERAL'
  dailyTrend: 'ALTA' | 'BAIXA' | 'LATERAL'
}