import React from 'react';
import { formatHours } from './useTrackerData';

// Every tracked app with its hours and share, so nothing depends on reading a chart.
export function AppTable({ apps }) {
  const total = apps.reduce((s, a) => s + a.hours, 0);
  const max = apps[0]?.hours || 1;

  return (
    <table className="apps">
      <thead>
        <tr>
          <th className="rank">#</th>
          <th>App</th>
          <th className="num">Hours</th>
          <th className="num">Share</th>
          <th className="bar-col" aria-hidden="true"></th>
        </tr>
      </thead>
      <tbody>
        {apps.map((a, i) => (
          <tr key={a.name}>
            <td className="rank">{i + 1}</td>
            <td>{a.name}</td>
            <td className="num">{formatHours(a.hours)}</td>
            <td className="num">{Math.round((a.hours / total) * 100)}%</td>
            <td className="bar-col">
              <div className="meter"><div style={{ width: `${(a.hours / max) * 100}%` }} /></div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
