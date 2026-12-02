import React from 'react';

import './App.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';

import { useTrackerData } from './useTrackerData';
import { StatTiles } from './StatTiles';
import { HoursChart } from './HoursChart';
import { ShareChart } from './ShareChart';
import { AppTable } from './AppTable';

function App() {
  const { apps, error, updatedAt } = useTrackerData();

  return (
    <div className="viz-root">
      <header className="topbar">
        <div className="brand">
          <img src="/gt-logo.png" alt="" className="brand-logo" />
          <span>GameTracker</span>
        </div>
        <div className="topbar-right">
          {updatedAt && (
            <span className="muted">Updated {updatedAt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>
          )}
          <a className="gh" href="https://github.com/MangoDevx/GameTracker" target="_blank" rel="noreferrer">
            <i className="pi pi-github" /> GitHub
          </a>
        </div>
      </header>

      <main className="content">
        <h1 className="page-title">Your playtime</h1>
        <p className="muted page-sub">Hours tracked per game and app. Refreshes every minute.</p>

        {error && <div className="notice">Can't reach the tracker API. Make sure GameTracker is running.</div>}
        {!error && apps.length === 0 && <div className="notice">Nothing tracked yet. Launch a game and check back in a few minutes.</div>}

        {apps.length > 0 && (
          <>
            <StatTiles apps={apps} />
            <div className="grid-2">
              <section className="card">
                <h2>Hours by app</h2>
                <HoursChart apps={apps} />
              </section>
              <section className="card">
                <h2>Share of time</h2>
                <ShareChart apps={apps} />
              </section>
            </div>
            <section className="card">
              <h2>All tracked apps</h2>
              <AppTable apps={apps} />
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
