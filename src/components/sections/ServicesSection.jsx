import MiniBars from '../ui/MiniBars'
import StatusPill from '../ui/StatusPill'
import { useState } from 'react'

function ServicesSection({ services }) {
  const [searchTerm, setSearchTerm] = useState('')
  const normalizedSearch = searchTerm.trim().toLowerCase()

  const filteredServices = services.filter((service) => {
    if (!normalizedSearch) {
      return true
    }

    return [service.name, service.cluster, service.status].some((value) =>
      value.toLowerCase().includes(normalizedSearch),
    )
  })

  return (
    <section className="section d-flex flex-column">
      <div className="section__header d-flex flex-column flex-xl-row justify-content-between align-items-start align-items-xl-center gap-3">
        <div>
          <p className="eyebrow mb-2">ECS health</p>
          <h3 className="h2 mb-0">Service health snapshot</h3>
        </div>
        <p className="subtle mb-0">86 services across all clusters.</p>
      </div>

      <div className="panel table-panel card border-0">
        <div className="card-body">
          <div className="table-toolbar d-flex flex-column flex-lg-row gap-3">
            <input
              className="search-input form-control"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search cluster or service..."
              aria-label="Search services"
            />
            <button type="button" className="ghost-button ghost-button--compact btn">
              All clusters
            </button>
          </div>
          <div className="table-responsive">
            <table className="data-table table align-middle mb-0">
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Cluster / Service</th>
                  <th>CPU</th>
                  <th>Memory</th>
                  <th>Tasks</th>
                  <th>Pending</th>
                  <th>Last 4h</th>
                </tr>
              </thead>
              <tbody>
                {filteredServices.map((service) => (
                  <tr key={service.name}>
                    <td>
                      <StatusPill tone={service.status === 'critical' ? 'critical' : 'healthy'}>
                        {service.status}
                      </StatusPill>
                    </td>
                    <td>
                      <strong>{service.name}</strong>
                      <span>{service.cluster}</span>
                    </td>
                    <td>{service.cpu}</td>
                    <td>{service.memory}</td>
                    <td>{service.tasks}</td>
                    <td>{service.pending}</td>
                    <td>
                      <MiniBars tone={service.trend} />
                    </td>
                  </tr>
                ))}
                {filteredServices.length === 0 && (
                  <tr>
                    <td colSpan="7" className="table-empty">
                      No services match your search.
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

export default ServicesSection
