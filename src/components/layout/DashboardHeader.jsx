function DashboardHeader({ eyebrow, title, description, theme, onThemeToggle }) {
  const nextThemeLabel = theme === 'dark' ? 'Light mode' : 'Dark mode'

  return (
    <header className="topbar d-flex flex-column flex-xl-row justify-content-between align-items-start align-items-xl-center gap-4">
      <div className="pe-xl-4">
        {/* <p className="eyebrow mb-2">{eyebrow}</p> */}
        <h2 className="display-8 fw-semibold mb-2">{title}</h2>
        <p className="subtle mb-0">{description}</p>
      </div>

      <div className="topbar__actions d-flex flex-wrap align-items-center">
        {/* <div className="topbar__status d-inline-flex align-items-center">
          <span className="live-dot" />
          Auto-refresh every 60s
        </div> */}
        <button
          type="button"
          className="ghost-button ghost-button--theme btn"
          onClick={onThemeToggle}
          aria-label={`Switch to ${nextThemeLabel}`}
        >
          {/* <span className="theme-toggle__icon" aria-hidden="true">
            {theme === 'dark' ? 'LM' : 'DM'}
          </span> */}
          <span className="summary-card__icon">
          </span>
          {nextThemeLabel}
        </button>
        <button type="button" className="ghost-button btn">
          View history
        </button>
        <button type="button" className="ghost-button btn">
          Refresh now
        </button>
      </div>
    </header>
  )
}

export default DashboardHeader
