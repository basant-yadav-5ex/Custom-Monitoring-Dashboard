function StatusPill({ children, tone }) {
  return <span className={`status-pill status-pill--${tone}`}>{children}</span>
}

export default StatusPill
