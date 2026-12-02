import React from 'react';

const API_URL = 'https://localhost:42426/trackerapi';
const REFRESH_MS = 60000;

// Fetches tracked apps once for the whole dashboard and refreshes every minute.
// Returns apps sorted by hours, most played first.
export function useTrackerData() {
  const [state, setState] = React.useState({ apps: [], error: false, updatedAt: null });

  React.useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await fetch(API_URL);
        const rows = await response.json();
        const apps = rows
          .map(r => ({ name: r.Name, hours: r.MinutesRan / 60 }))
          .sort((a, b) => b.hours - a.hours);
        if (!cancelled) setState({ apps, error: false, updatedAt: new Date() });
      } catch {
        if (!cancelled) setState(s => ({ ...s, error: true }));
      }
    }

    load();
    const handle = setInterval(load, REFRESH_MS);
    return () => {
      cancelled = true;
      clearInterval(handle);
    };
  }, []);

  return state;
}

export function formatHours(hours) {
  if (hours < 1) return `${Math.round(hours * 60)} min`;
  return `${hours.toFixed(hours < 10 ? 1 : 0)} h`;
}
