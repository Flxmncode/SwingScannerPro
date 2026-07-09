import { assets } from '../data/assets'
import { SummaryCard } from '../components/SummaryCard'
import { AssetTable } from '../components/AssetTable'

export function Dashboard() {
  const compraForte = assets.filter((a) => a.status === 'COMPRA_FORTE').length
  const vendaForte = assets.filter((a) => a.status === 'VENDA_FORTE').length
  const observacao = assets.filter((a) => a.status === 'OBSERVACAO').length
  const neutro = assets.filter((a) => a.status === 'NEUTRO').length

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Dashboard</h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px',
          marginBottom: '24px',
        }}
      >
        <SummaryCard title="Compra Forte" value={compraForte} color="#22c55e" />
        <SummaryCard title="Venda Forte" value={vendaForte} color="#ef4444" />
        <SummaryCard title="Observação" value={observacao} color="#eab308" />
        <SummaryCard title="Neutro" value={neutro} color="#94a3b8" />
      </div>

      <AssetTable assets={assets} />
    </div>
  )
}