import { useState } from 'react'
import StatusPill from '../ui/StatusPill'

function DatabaseSection({ databases }) {
  const [searchTerm, setSearchTerm] = useState('')
  const normalizedSearch = searchTerm.trim().toLowerCase()

  const filteredDatabases = databases.filter((database) => {
    if (!normalizedSearch) {
      return true
    }

    return [database.name, database.engine, database.className].some((value) =>
      value.toLowerCase().includes(normalizedSearch),
    )
  })

  return (
    <section className="section d-flex flex-column">
      <div className="section__header d-flex flex-column flex-xl-row justify-content-between align-items-start align-items-xl-center gap-3">
        <div>
          <p className="eyebrow mb-2">Database health</p>
          <h3 className="h2 mb-0">RDS and Aurora watchlist</h3>
        </div>
        <div className="severity-strip d-flex flex-wrap align-items-center">
          <StatusPill tone="healthy">60 healthy</StatusPill>
          <StatusPill tone="warning">1 watch</StatusPill>
          <StatusPill tone="critical">1 critical</StatusPill>
        </div>
      </div>

      <div className="panel table-panel card border-0">
        <div className="card-body">
          <div className="table-toolbar d-flex flex-column flex-lg-row gap-3">
            <input
              className="search-input form-control"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search DB name..."
              aria-label="Search databases"
            />
            <button type="button" className="ghost-button ghost-button--compact btn">
              Amazon RDS
            </button>
          </div>
          <div className="table-responsive">
            <table className="data-table data-table--db table align-middle mb-0">
              <thead>
                <tr>
                  <th>DB Name</th>
                  <th>Engine</th>
                  <th>Class</th>
                  <th>vCPUs / ACU</th>
                  <th>CPU %</th>
                  <th>Load / Cap</th>
                  <th>Wait ratio</th>
                  <th>Storage</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredDatabases.map((database) => (
                  <tr key={database.name}>
                    <td>
                      <strong>{database.name}</strong>
                    </td>
                    <td>{database.engine}</td>
                    <td>{database.className}</td>
                    <td>{database.vcpu}</td>
                    <td>{database.cpu}</td>
                    <td>{database.load}</td>
                    <td>{database.wait}</td>
                    <td>{database.storage}</td>
                    <td>
                      <StatusPill
                        tone={
                          database.status === 'critical'
                            ? 'critical'
                            : database.status === 'watch'
                              ? 'warning'
                              : 'healthy'
                        }
                      >
                        {database.status}
                      </StatusPill>
                    </td>
                  </tr>
                ))}
                {filteredDatabases.length === 0 && (
                  <tr>
                    <td colSpan="9" className="table-empty">
                      No databases match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DatabaseSection
