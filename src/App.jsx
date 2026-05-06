import { useEffect, useState } from 'react'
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

const THEME_STORAGE_KEY = 'monitoring-dashboard-theme'

function getPreferredTheme() {
  if (typeof window === 'undefined') {
    return 'dark'
  }

  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)

  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme
  }

  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [theme, setTheme] = useState(getPreferredTheme)
  const headerContent = tabMeta[activeTab] ?? tabMeta.dashboard

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  function handleThemeToggle() {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="shell container-fluid px-0">
      <Sidebar navGroups={navGroups} activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="dashboard">
        <DashboardHeader
          eyebrow={headerContent.eyebrow}
          title={headerContent.title}
          description={headerContent.description}
          theme={theme}
          onThemeToggle={handleThemeToggle}
        />

        {tabComponents[activeTab]}
      </main>
    </div>
  )
}

export default App
