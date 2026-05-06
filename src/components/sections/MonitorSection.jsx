import Sparkline from '../ui/Sparkline'

function MonitorSection({ cards }) {
  return (
    <section className="section d-flex flex-column">
      <div className="section__header d-flex flex-column flex-xl-row justify-content-between align-items-start align-items-xl-center gap-3">
        <div>
          <p className="eyebrow mb-2">Video upload monitors</p>
          <h3 className="h2 mb-0">Tenant and bucket activity</h3>
        </div>
        <p className="subtle mb-0">Sampled every minute across Truvideo, COX, and TRU buckets.</p>
      </div>

      <div className="monitor-grid row g-3">
        {cards.map((card) => (
          <div key={card.name} className="col-12 col-xl-6">
            <article className={`panel monitor-card monitor-card--${card.state} card h-100 border-0`}>
              <div className="card-body d-flex flex-column">
                <div className="monitor-card__top d-flex justify-content-between align-items-start gap-3">
                  <div>
                    <h4 className="h4 mb-1">{card.name}</h4>
                    <p className="mb-0">{card.group}</p>
                  </div>
                  <div className="monitor-card__metric">
                    <strong>{card.metric}</strong>
                    <span>{card.metricLabel}</span>
                  </div>
                </div>
                <Sparkline points={card.points} tone={card.state === 'idle' ? 'red' : 'cyan'} />
                <div className="monitor-card__footer d-flex justify-content-between flex-wrap gap-2 mt-auto">
                  <span>Anomaly timeline - 60 min</span>
                  <span>{card.state === 'idle' ? 'no samples yet' : 'no anomalies detected'}</span>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}

export default MonitorSection
