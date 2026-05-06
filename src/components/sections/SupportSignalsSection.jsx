import Sparkline from '../ui/Sparkline'

function SupportSignalsSection({ points }) {
  return (
    <section className="panel support-panel card border-0">
      <div className="card-body">
        <div className="section__header d-flex flex-column flex-xl-row justify-content-between align-items-start align-items-xl-center gap-3">
          <div>
            <p className="eyebrow mb-2">Support signals</p>
            <h3 className="h2 mb-0">Tickets - last 24h</h3>
          </div>
          <p className="subtle mb-0">Baseline vs rolling average with anomaly threshold.</p>
        </div>
        <div className="support-panel__chart">
          <Sparkline points={points} tone="cyan" />
        </div>
        <div className="support-panel__legend d-flex flex-wrap justify-content-between align-items-center">
          <span>
            <i className="legend legend--cyan" />
            Tickets
          </span>
          <span>
            <i className="legend legend--red" />
            Threshold
          </span>
          <span className="support-panel__summary">Current: 0 - Last anomaly 7 days ago</span>
        </div>
      </div>
    </section>
  )
}

export default SupportSignalsSection
