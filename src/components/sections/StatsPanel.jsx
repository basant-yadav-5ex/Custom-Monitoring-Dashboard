function StatsPanel({ stats }) {
  return (
    <section className="panel panel--stats card border-0">
      <div className="card-body p-3 p-lg-4">
        <div className="row g-3 align-items-center">
          {stats.map((stat) => (
            <div key={stat.label} className="col-12 col-md-6 col-xl">
              <div className="metric-tile h-100">
                <p className="mb-2">{stat.label}</p>
                <strong>{stat.value}</strong>
              </div>
            </div>
          ))}
          <div className="col-12 col-xl-auto">
            <button type="button" className="ghost-button ghost-button--compact btn w-100">
              View history
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StatsPanel
