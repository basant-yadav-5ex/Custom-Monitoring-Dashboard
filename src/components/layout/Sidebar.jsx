function Sidebar({ navGroups, activeTab, onTabChange }) {
  return (
    <aside className="sidebar d-flex flex-column">
      <div className="brand d-flex align-items-center">
        <div className="brand__mark">M</div>
        <div>
          <p className="eyebrow mb-1">Operations</p>
          <h1 className="h3 mb-0">Monitoring</h1>
        </div>
      </div>

      <nav className="sidebar__nav d-flex flex-column">
        {navGroups.map((group) => (
          <section key={group.label} className="nav-group">
            <p className="nav-group__label mb-1">{group.label}</p>
            {group.items.map((item) => (
              <button
                key={`${group.label}-${item.id}-${item.label}`}
                type="button"
                className={`nav-item btn w-100 d-flex align-items-center text-start ${activeTab === item.id ? 'nav-item--active' : ''}`}
                onClick={() => onTabChange(item.id)}
              >
                <span className="nav-item__dot" />
                {item.label}
              </button>
            ))}
          </section>
        ))}
      </nav>

      <div className="sidebar__footer card border-0">
        <div className="card-body p-0 d-flex flex-column gap-3">
          <div>
            <p className="eyebrow mb-2">Live sync</p>
            <strong className="d-block">Updated less than a minute ago</strong>
          </div>
          <button type="button" className="ghost-button btn">
            Refresh from AWS
          </button>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
