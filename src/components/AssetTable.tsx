import type { Asset } from '../types/asset'

type AssetTableProps = {
  assets: Asset[]
}

function statusLabel(status: Asset['status']) {
  const labels = {
    COMPRA_FORTE: '🟢 Compra Forte',
    VENDA_FORTE: '🔴 Venda Forte',
    OBSERVACAO: '🟡 Observação',
    NEUTRO: '⚪ Neutro',
  }

  return labels[status]
}

export function AssetTable({ assets }: AssetTableProps) {
  return (
    <div
      style={{
        background: '#111827',
        border: '1px solid #1f2937',
        borderRadius: '16px',
        overflow: 'hidden',
      }}
    >
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ color: '#94a3b8', textAlign: 'left' }}>
            <th style={{ padding: '16px' }}>Ativo</th>
            <th>Mercado</th>
            <th>Preço</th>
            <th>Score</th>
            <th>Status</th>
            <th>Semanal</th>
            <th>Diário</th>
          </tr>
        </thead>

        <tbody>
          {assets.map((asset) => (
            <tr key={asset.ticker} style={{ borderTop: '1px solid #1f2937' }}>
              <td style={{ padding: '16px' }}>
                <strong>{asset.ticker}</strong>
                <br />
                <span style={{ color: '#94a3b8' }}>{asset.name}</span>
              </td>
              <td>{asset.market}</td>
              <td>{asset.price}</td>
              <td>{asset.score}</td>
              <td>{statusLabel(asset.status)}</td>
              <td>{asset.weeklyTrend}</td>
              <td>{asset.dailyTrend}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}