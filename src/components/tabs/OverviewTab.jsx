import { useState } from 'react'
import DatabaseSection from '../sections/DatabaseSection'
import FindingsSection from '../sections/FindingsSection'
import MonitorSection from '../sections/MonitorSection'
import ServicesSection from '../sections/ServicesSection'
import StatsPanel from '../sections/StatsPanel'
import SummaryGrid from '../sections/SummaryGrid'

const bottomTabs = [
  {
    id: 'findings',
    label: 'Config and health recommendations',
  },
  {
    id: 'database',
    label: 'RDS and Aurora watchlist',
  },
  {
    id: 'services',
    label: 'Service health snapshot',
  },
]

function OverviewTab({
  summaryCards,
  uploadStats,
  monitorCards,
  findings,
  services,
  databases,
}) {
  const [activeBottomTab, setActiveBottomTab] = useState('findings')

  return (
    <>
      <SummaryGrid cards={summaryCards} />
      <StatsPanel stats={uploadStats} />
      <MonitorSection cards={monitorCards} />

      <section className="section d-flex flex-column">
        <div className="bottom-tabs-nav d-flex flex-wrap gap-2" role="tablist" aria-label="Monitoring dashboard detail tabs">
          {bottomTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeBottomTab === tab.id}
              className={`bottom-tabs-nav__button btn ${activeBottomTab === tab.id ? 'bottom-tabs-nav__button--active' : ''}`}
              onClick={() => setActiveBottomTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeBottomTab === 'findings' && <FindingsSection findings={findings} />}
        {activeBottomTab === 'database' && <DatabaseSection databases={databases} />}
        {activeBottomTab === 'services' && <ServicesSection services={services} />}
      </section>
    </>
  )
}

export default OverviewTab
