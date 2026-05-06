export const navGroups = [
  {
    label: 'Overview',
    items: [
      { id: 'dashboard', label: 'Monitoring Dashboard' },
      { id: 'uploads', label: 'Video Upload Monitor' },
      { id: 'daily-checks', label: 'Daily Checks' },
    ],
  },
  {
    label: 'Infrastructure',
    items: [
      { id: 'canaries', label: 'Canaries' },
      { id: 'ecs', label: 'ECS Health' },
      { id: 'database', label: 'Database Health' },
      { id: 'cluster-configs', label: 'Cluster Configs' },
    ],
  },
  {
    label: 'Operations',
    items: [
      { id: 'incidents', label: 'Incidents' },
      { id: 'support-signals', label: 'Support Signals' },
      { id: 'deployment-summary', label: 'Deployment Summary' },
    ],
  },
]

export const summaryCards = [
  {
    title: 'Canaries',
    value: '41/41 passing',
    note: 'All synthetic journeys stable',
    tone: 'healthy',
  },
  {
    title: 'DB Health',
    value: '77/77 healthy',
    note: 'No overloaded production clusters',
    tone: 'healthy',
  },
  {
    title: 'ECS Health',
    value: '55 healthy',
    note: '7 degraded, 24 critical services',
    tone: 'warning',
  },
  {
    title: 'Daily Checks',
    value: 'Completed',
    note: 'Last run 2026-05-05 16:41 IST',
    tone: 'healthy',
  },
]

export const uploadStats = [
  { label: 'Total uploads today (UTC)', value: '12,601' },
  { label: 'Last hour', value: '5,010' },
  { label: 'Last minute', value: '489' },
]

export const monitorCards = [
  {
    name: 'Truvideo',
    group: 'TVIN',
    metric: '18',
    metricLabel: 'Last min',
    points: [8, 2, 3, 2, 2, 3, 11, 3, 10, 5, 3, 7, 5, 10, 9, 9, 7, 10, 9, 3, 7, 8, 6, 7, 4, 9, 3, 7, 4, 6, 15, 8, 13, 7, 14, 9, 8, 24, 23, 9, 12, 16, 23, 13, 19, 13, 23],
    state: 'watching',
  },
  {
    name: 'Xtime',
    group: 'COX',
    metric: '460',
    metricLabel: 'Last min',
    points: [1, 4, 1, 3, 1, 1, 0, 1, 0, 2, 1, 1, 1, 3, 2, 5, 4, 9, 5, 5, 6, 9, 4, 6, 5, 8, 5, 5, 10, 4, 5, 3, 4, 5, 5, 4, 10, 16, 15, 13, 20, 21, 22, 40, 44, 37, 30, 39],
    state: 'surging',
  },
  {
    name: 'Vin Solutions',
    group: 'COX',
    metric: '0',
    metricLabel: 'Last min',
    points: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    state: 'idle',
  },
  {
    name: 'Auto Alert',
    group: 'TRU',
    metric: '0',
    metricLabel: 'Last min',
    points: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    state: 'idle',
  },
  {
    name: 'Reynolds Service',
    group: 'Frozen',
    metric: '3',
    metricLabel: 'At 16:34',
    points: [2, 2, 2, 2, 1, 1, 2, 3, 5, 8, 10, 11, 9, 6, 4, 3, 2, 2, 4, 7, 10, 10, 9, 8, 7, 5, 4, 3, 3, 6, 9, 9, 8, 5, 3],
    state: 'steady',
  },
  {
    name: 'Karmak',
    group: 'TRU',
    metric: '0',
    metricLabel: 'Last min',
    points: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    state: 'idle',
  },
]

export const findings = [
  {
    severity: 'Critical',
    category: 'performance',
    service: 'endlink-api-prod',
    title: 'Memory utilization exceeds 100%',
    detail:
      'p95 memory remained above the configured limit, increasing the risk of OOM kills and unstable deployments.',
    recommendation:
      'Increase task memory, validate metric wiring, and add alerting on task exits and p95 memory.',
  },
  {
    severity: 'High',
    category: 'availability',
    service: 'cox-endlink-ui',
    title: 'Health check grace period is 0',
    detail:
      'New tasks may be recycled before the application finishes booting, especially during deploys and autoscaling events.',
    recommendation:
      'Set a non-zero grace window based on startup time and confirm tasks pass checks consistently.',
  },
  {
    severity: 'High',
    category: 'performance',
    service: 'custom-links-api-prod',
    title: 'Sustained CPU pressure',
    detail:
      'CPU remained elevated long enough to affect request latency and throttling risk under steady traffic.',
    recommendation:
      'Review scaling policy, raise task CPU, and profile expensive endpoints before the next traffic spike.',
  },
]

export const services = [
  {
    name: 'ai-embedding-prod',
    cluster: 'prod-ecs - us-west-2',
    status: 'healthy',
    cpu: '0.0%',
    memory: '14.0%',
    tasks: '1/1',
    pending: '0',
    trend: 'good',
  },
  {
    name: 'ai-engine-api',
    cluster: 'prod-ecs - us-west-2',
    status: 'healthy',
    cpu: '0.1%',
    memory: '33.8%',
    tasks: '2/2',
    pending: '0',
    trend: 'good',
  },
  {
    name: 'aiva-worker',
    cluster: 'prod-ecs - us-west-2',
    status: 'healthy',
    cpu: '0.0%',
    memory: '16.5%',
    tasks: '1/1',
    pending: '0',
    trend: 'good',
  },
  {
    name: 'appointment-api-prod',
    cluster: 'prod-ecs - us-west-2',
    status: 'critical',
    cpu: '5.4%',
    memory: '152.9%',
    tasks: '2/2',
    pending: '0',
    trend: 'critical',
  },
  {
    name: 'authentication-api-prod',
    cluster: 'prod-ecs - us-west-2',
    status: 'healthy',
    cpu: '0.2%',
    memory: '26.1%',
    tasks: '2/2',
    pending: '0',
    trend: 'good',
  },
]

export const databases = [
  {
    name: 'analytics',
    engine: 'aurora-postgresql 15.12',
    className: 'db.serverless',
    vcpu: '0.7',
    cpu: '28.7',
    load: '0.342',
    wait: '0.000',
    storage: '1 / none',
    status: 'healthy',
  },
  {
    name: 'appointment-api-prod',
    engine: 'aurora-mysql 8.0',
    className: 'cluster',
    vcpu: '0.5',
    cpu: '28.4',
    load: '0.256',
    wait: '0.000',
    storage: '1 / none',
    status: 'healthy',
  },
  {
    name: 'cox-media-platform-core-api-prod',
    engine: 'aurora-mysql 8.0',
    className: 'cluster',
    vcpu: '2.0',
    cpu: '0.4',
    load: '0.008',
    wait: '0.959',
    storage: '1 / none',
    status: 'watch',
  },
  {
    name: 'sql-ai-bot-instance-1',
    engine: 'RDS MySQL 8.0',
    className: 'instance',
    vcpu: '2.0',
    cpu: '61.3',
    load: '1.227',
    wait: '0.510',
    storage: '746 / 812',
    status: 'critical',
  },
]

export const supportSignalPoints = [0, 1, 1, 2, 1, 3, 2, 2, 3, 2, 1, 0, 1, 1, 2, 1, 0, 0, 0, 1, 1, 0, 0, 1, 0]

export const tabMeta = {
  dashboard: {
    eyebrow: 'Custom monitoring dashboard',
    title: 'Operational command center',
    description: 'Unified view for uploads, canaries, ECS services, findings, and database health.',
  },
  uploads: {
    eyebrow: 'Video upload monitor',
    title: 'Tenant and bucket activity',
    description: 'Live upload behavior across TVIN, COX, and TRU tenants with anomaly timelines.',
  },
  canaries: {
    eyebrow: 'Canaries',
    title: 'Synthetic journey status',
    description: 'Quick health summary for high-priority synthetic checks and operational coverage.',
  },
  ecs: {
    eyebrow: 'ECS health',
    title: 'Service health snapshot',
    description: 'Per-service CPU, memory, tasks, and four-hour stability view across clusters.',
  },
  database: {
    eyebrow: 'Database health',
    title: 'RDS and Aurora watchlist',
    description: 'Operational metrics for relational infrastructure with health-based categorization.',
  },
  'cluster-configs': {
    eyebrow: 'Cluster configs',
    title: 'Config and health recommendations',
    description: 'Prioritized findings with recommended actions for capacity, availability, and reliability.',
  },
  incidents: {
    eyebrow: 'Incidents',
    title: 'Incident recommendations',
    description: 'Open operational issues and the next recommended action for incident response.',
  },
  'daily-checks': {
    eyebrow: 'Daily checks',
    title: 'Support and completion signals',
    description: 'Recent signal trends, completion state, and anomaly threshold tracking.',
  },
  'support-signals': {
    eyebrow: 'Support signals',
    title: 'Support and completion signals',
    description: 'Recent signal trends, completion state, and anomaly threshold tracking.',
  },
  'deployment-summary': {
    eyebrow: 'Deployment summary',
    title: 'Release and deployment overview',
    description: 'High-level view of current operational health, service status, and platform readiness.',
  },
}
