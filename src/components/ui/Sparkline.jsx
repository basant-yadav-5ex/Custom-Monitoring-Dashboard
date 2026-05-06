function Sparkline({ points, tone = 'cyan' }) {
  const width = 320
  const height = 96
  const max = Math.max(...points, 1)
  const step = width / Math.max(points.length - 1, 1)
  const line = points
    .map((point, index) => {
      const x = index * step
      const y = height - (point / max) * (height - 8) - 4
      return `${x},${y}`
    })
    .join(' ')

  const area = `0,${height} ${line} ${width},${height}`

  return (
    <svg className="sparkline" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`area-${tone}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tone === 'red' ? '#ff5b5b' : '#2ec7ff'} stopOpacity="0.32" />
          <stop offset="100%" stopColor={tone === 'red' ? '#ff5b5b' : '#2ec7ff'} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`M ${area}`} fill={`url(#area-${tone})`} />
      <polyline
        fill="none"
        stroke={tone === 'red' ? '#ff5b5b' : '#2ec7ff'}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        points={line}
      />
      <line className="sparkline__threshold" x1="0" y1={height - 6} x2={width} y2={height - 6} />
    </svg>
  )
}

export default Sparkline
