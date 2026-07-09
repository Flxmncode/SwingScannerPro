type SummaryCardProps = {
  title: string
  value: number
  color: string
}

export function SummaryCard({
  title,
  value,
  color,
}: SummaryCardProps) {
  return (
    <div
      style={{
        background: '#111827',
        borderRadius: '16px',
        padding: '20px',
        border: '1px solid #1f2937',
        minHeight: '120px',
      }}
    >
      <h3
        style={{
          color,
          marginBottom: '10px',
          fontSize: '18px',
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          fontSize: '42px',
        }}
      >
        {value}
      </h1>
    </div>
  )
}