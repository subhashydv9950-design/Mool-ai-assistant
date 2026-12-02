import { useMemo, useState } from 'react'

type Module = {
  name: string
  description: string
  category: string
  icon: string
  status: 'planned' | 'foundation'
}

const modules: Module[] = [
  { name: 'AI Chat', description: 'A single workspace for asking, reasoning and creating.', category: 'Core', icon: '✦', status: 'foundation' },
  { name: 'Deep Research', description: 'Multi-source research, citations and source comparison.', category: 'Knowledge', icon: '⌕', status: 'planned' },
  { name: 'Image Studio', description: 'Generate, edit and prepare visual assets.', category: 'Create', icon: '▧', status: 'planned' },
  { name: 'Video Studio', description: 'Turn concepts and scripts into video workflows.', category: 'Create', icon: '▶', status: 'planned' },
  { name: 'Voice Live', description: 'Natural two-way voice conversations and transcripts.', category: 'Audio', icon: '◖', status: 'planned' },
  { name: 'Documents', description: 'Read, compare, summarize and create files.', category: 'Work', icon: '▤', status: 'planned' },
  { name: 'Learning Hub', description: 'Personal tutoring, practice and study planning.', category: 'Learn', icon: '⌂', status: 'planned' },
  { name: 'Developer Studio', description: 'Build, explain, test and review software.', category: 'Build', icon: '</>', status: 'planned' },
  { name: 'App Builder', description: 'Plan and assemble web and mobile applications.', category: 'Build', icon: '▦', status: 'planned' },
  { name: 'Data Intelligence', description: 'Explore datasets, charts and analytical reports.', category: 'Analyze', icon: '⌁', status: 'planned' },
  { name: 'Social Studio', description: 'Plan content and campaigns across social channels.', category: 'Business', icon: '◎', status: 'planned' },
  { name: 'AI Agents', description: 'Permission-aware agents and supervised workflows.', category: 'Automate', icon: '⟡', status: 'planned' },
]

const categories = ['All modules', 'Core', 'Knowledge', 'Create', 'Audio', 'Work', 'Learn', 'Build', 'Analyze', 'Business', 'Automate']

function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All modules')

  const visibleModules = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()
    return modules.filter((module) => {
      const matchesCategory = category === 'All modules' || module.category === category
      const matchesQuery = !normalizedQuery || `${module.name} ${module.description} ${module.category}`.toLocaleLowerCase().includes(normalizedQuery)
      return matchesCategory && matchesQuery
    })
  }, [category, query])

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="MOOL AI home">
          <span className="brand-mark">M</span>
          <span>MOOL<span className="brand-ai">AI</span><small>UNIVERSAL WORKSPACE</small></span>
        </a>
        <div className="nav-label">WORKSPACE</div>
        <a className="nav-link active" href="#home"><span>⌂</span> Command Center</a>
        <a className="nav-link" href="#modules"><span>▦</span> All modules</a>
        <a className="nav-link" href="#activity"><span>◷</span> Recent activity</a>
        <div className="sidebar-bottom">
          <div className="plan-card"><span className="plan-dot" /> FOUNDATION PREVIEW<p>Account plans and credits will be connected after secure authentication and billing are implemented.</p></div>
          <a className="nav-link" href="#workspace-settings"><span>⚙</span> Settings</a>
          <a className="profile-link" href="#workspace-settings"><span className="avatar">S</span><span>Workspace owner<small>Local preview</small></span><span className="profile-more">···</span></a>
        </div>
      </aside>

      <main className="main-content" id="home">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <strong>Command Center</strong></div>
          <div className="topbar-actions"><span className="system-status"><i /> Foundation build</span><button className="icon-button" aria-label="Notifications">♧</button><button className="upgrade-button" type="button" disabled title="Billing will be enabled in a later phase">Plans &amp; credits <span>↗</span></button></div>
        </header>

        <section className="hero">
          <div className="eyebrow"><span /> YOUR UNIVERSAL AI COMMAND CENTER</div>
          <h1>One place.<br /><span>Every possibility.</span></h1>
          <p className="hero-copy">Bring ideas, questions, research and work into one intelligent workspace. MOOL AI is being built module by module, with reliability and trust at its core.</p>
          <div className="command-box" id="command">
            <div className="command-top"><span className="command-spark">✦</span><span>What would you like to work on?</span><span className="command-mode">Universal mode <span>⌄</span></span></div>
            <label className="sr-only" htmlFor="command-search">Find an available module</label>
            <input id="command-search" value={query} onChange={(event) => { setQuery(event.target.value); setCategory('All modules') }} placeholder="Search modules, e.g. research, image, coding..." />
            <div className="command-bottom"><span className="input-hint">Module discovery preview · AI execution is not connected yet</span><button type="button" className="send-button" disabled aria-label="Send prompt">↑</button></div>
          </div>
          <div className="hero-footnote"><span>✧</span> Designed to understand your intent and route work to the right tool.</div>
        </section>

        <section className="modules-section" id="modules">
          <div className="section-heading"><div><div className="eyebrow">THE MOOL AI ECOSYSTEM</div><h2>Explore your workspace</h2><p>Specialist tools, connected through one command center.</p></div><span className="module-count">{visibleModules.length} MODULES</span></div>
          <div className="category-list" role="group" aria-label="Filter modules">
            {categories.map((item) => <button type="button" key={item} className={category === item ? 'category-chip selected' : 'category-chip'} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <div className="module-grid">
            {visibleModules.map((module) => <article className="module-card" key={module.name}>
              <div className="module-card-top"><span className="module-icon">{module.icon}</span><span className={module.status === 'foundation' ? 'status-pill foundation' : 'status-pill'}>{module.status === 'foundation' ? 'Foundation' : 'Planned'}</span></div>
              <h3>{module.name}</h3><p>{module.description}</p><div className="module-card-footer"><span>{module.category}</span><span aria-hidden="true">↗</span></div>
            </article>)}
          </div>
          {visibleModules.length === 0 && <div className="empty-state"><span>⌕</span><h3>No matching modules</h3><p>Try another search term or choose a different category.</p><button type="button" onClick={() => { setQuery(''); setCategory('All modules') }}>Clear filters</button></div>}
        </section>

        <section className="activity-section" id="activity" aria-labelledby="activity-title"><div className="eyebrow">WORKSPACE HISTORY</div><h2 id="activity-title">Recent activity</h2><p>Your recent chats, files and projects will appear here after workspace storage is connected.</p></section>
        <footer className="app-footer" id="workspace-settings"><span>MOOL AI <span className="footer-dot">·</span> Built for thoughtful work</span><span>Founder &amp; Developer: Subhash Yadav</span></footer>
      </main>
      <nav className="mobile-nav" aria-label="Mobile navigation"><a href="#home" className="mobile-nav-link active"><span>⌂</span><small>Home</small></a><a href="#modules" className="mobile-nav-link"><span>▦</span><small>Modules</small></a><a href="#command" className="mobile-nav-link"><span>✦</span><small>Search</small></a><a href="#activity" className="mobile-nav-link"><span>◷</span><small>Activity</small></a></nav>
    </div>
  )
}

export default App
