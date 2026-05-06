import StatusPill from '../ui/StatusPill'

function SummaryGrid({ cards }) {
  return (
    <section className="summary-grid row g-3">
      {cards.map((card) => (
        <div key={card.title} className="col-12 col-sm-6 col-xxl-3">
          <article className={`summary-card summary-card--${card.tone} card h-100 border-0`}>
            <div className="card-body d-flex flex-column">
              <div className="summary-card__head d-flex justify-content-between align-items-center">
                <span className="summary-card__icon" />
                <StatusPill tone={card.tone}>{card.tone}</StatusPill>
              </div>
              <p className="summary-card__title mb-2">{card.title}</p>
              <strong className="summary-card__value">{card.value}</strong>
              <p className="summary-card__note mb-0">{card.note}</p>
            </div>
          </article>
        </div>
      ))}
    </section>
  )
}

export default SummaryGrid
