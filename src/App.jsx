import { useState } from 'react'
import './App.css'
import DashboardHeader from './components/layout/DashboardHeader'
import Sidebar from './components/layout/Sidebar'
import DatabaseSection from './components/sections/DatabaseSection'
import FindingsSection from './components/sections/FindingsSection'
import MonitorSection from './components/sections/MonitorSection'
import ServicesSection from './components/sections/ServicesSection'
import StatsPanel from './components/sections/StatsPanel'
import SummaryGrid from './components/sections/SummaryGrid'
import SupportSignalsSection from './components/sections/SupportSignalsSection'
import OverviewTab from './components/tabs/OverviewTab'
import TabPanel from './components/tabs/TabPanel'
import {
  databases,
  findings,
  monitorCards,
  navGroups,
  services,
  summaryCards,
  supportSignalPoints,
  tabMeta,
  uploadStats,
} from './data/dashboardData'

const tabComponents = {
  dashboard: (
    <OverviewTab
      summaryCards={summaryCards}
      uploadStats={uploadStats}
      monitorCards={monitorCards}
      findings={findings}
      services={services}
      databases={databases}
      supportSignalPoints={supportSignalPoints}
    />
  ),
  uploads: (
    <TabPanel>
      <StatsPanel stats={uploadStats} />
      <MonitorSection cards={monitorCards} />
    </TabPanel>
  ),
  canaries: (
    <TabPanel>
      <SummaryGrid cards={summaryCards.slice(0, 2)} />
      <SupportSignalsSection points={supportSignalPoints} />
    </TabPanel>
  ),
  ecs: (
    <TabPanel>
      <ServicesSection services={services} />
    </TabPanel>
  ),
  database: (
    <TabPanel>
      <DatabaseSection databases={databases} />
    </TabPanel>
  ),
  'cluster-configs': (
    <TabPanel>
      <FindingsSection findings={findings} />
    </TabPanel>
  ),
  incidents: (
    <TabPanel>
      <FindingsSection findings={findings} />
    </TabPanel>
  ),
  'daily-checks': (
    <TabPanel>
      <SummaryGrid cards={[summaryCards[3]]} />
      <SupportSignalsSection points={supportSignalPoints} />
    </TabPanel>
  ),
  'support-signals': (
    <TabPanel>
      <SummaryGrid cards={[summaryCards[3]]} />
      <SupportSignalsSection points={supportSignalPoints} />
    </TabPanel>
  ),
  'deployment-summary': (
    <OverviewTab
      summaryCards={summaryCards}
      uploadStats={uploadStats}
      monitorCards={monitorCards}
      findings={findings}
      services={services}
      databases={databases}
      supportSignalPoints={supportSignalPoints}
    />
  ),
}

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const headerContent = tabMeta[activeTab] ?? tabMeta.dashboard

  return (
    <div className="shell container-fluid px-0">
      <Sidebar navGroups={navGroups} activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="dashboard">
        <DashboardHeader
          eyebrow={headerContent.eyebrow}
          title={headerContent.title}
          description={headerContent.description}
        />

        {tabComponents[activeTab]}
      </main>
    </div>
  )
}

export default App
