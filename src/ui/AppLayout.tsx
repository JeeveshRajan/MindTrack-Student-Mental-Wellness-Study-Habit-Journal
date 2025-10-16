import { NavLink, Outlet } from 'react-router-dom';

export function AppLayout() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>MindTrack</h1>
        <nav>
          <NavLink to="/" end>Tracker</NavLink>
          <NavLink to="/insights">Insights</NavLink>
          <NavLink to="/mentor">Mentor</NavLink>
          <NavLink to="/timeline">Timeline</NavLink>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
      <footer className="app-footer">Be kind to yourself. One day at a time.</footer>
    </div>
  );
}


