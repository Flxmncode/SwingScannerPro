import { Dashboard } from '../pages/Dashboard'
import '../styles/main-layout.css'

export function MainLayout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h2>SS</h2>

        <nav>
          <a>Dashboard</a>
          <a>Scanner</a>
          <a>Watchlist</a>
          <a>Diário</a>
          <a>Config</a>
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h1>Swing Scanner Pro</h1>
          <input placeholder="Pesquisar ativo..." />
        </header>

        <section className="content">
          <Dashboard />
        </section>
      </main>
    </div>
  )
}