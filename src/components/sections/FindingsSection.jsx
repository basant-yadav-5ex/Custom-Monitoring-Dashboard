import StatusPill from '../ui/StatusPill'

function FindingsSection({ findings }) {
  return (
    <section className="section d-flex flex-column">
      <div className="section__header d-flex flex-column flex-xl-row justify-content-between align-items-start align-items-xl-center gap-3">
        <div>
          <p className="eyebrow mb-2">Findings</p>
          <h3 className="h2 mb-0">Config and health recommendations</h3>
        </div>
        <div className="severity-strip d-flex flex-wrap align-items-center">
          <StatusPill tone="critical">1 critical</StatusPill>
          <StatusPill tone="warning">13 high</StatusPill>
          <StatusPill tone="healthy">16 medium</StatusPill>
        </div>
      </div>

      <div className="finding-list d-flex flex-column">
        {findings.map((finding) => (
          <article key={finding.title} className="panel finding-card card border-0">
            <div className="card-body">
              <div className="finding-card__meta d-flex flex-column flex-xxl-row justify-content-between align-items-start gap-3">
                <div className="finding-card__tags d-flex flex-wrap">
                  <StatusPill tone={finding.severity === 'Critical' ? 'critical' : 'warning'}>
                    {finding.severity}
                  </StatusPill>
                  <span className="tag">{finding.category}</span>
                  <span className="tag">{finding.service}</span>
                </div>
                <div className="finding-card__actions d-flex flex-wrap">
                  <button type="button" className="primary-button primary-button--small btn">
                    Done
                  </button>
                  <button type="button" className="ghost-button ghost-button--compact btn">
                    Won&apos;t do
                  </button>
                </div>
              </div>
              <h4 className="mb-3">{finding.title}</h4>
              <p className="finding-card__detail mb-0">{finding.detail}</p>
              <div className="finding-card__recommendation">
                <strong>Recommendation:</strong> {finding.recommendation}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default FindingsSection
