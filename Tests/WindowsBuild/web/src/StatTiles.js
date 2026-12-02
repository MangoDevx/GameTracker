import React from 'react';
import { formatHours } from './useTrackerData';

export function StatTiles({ apps }) {
  const total = apps.reduce((sum, a) => sum + a.hours, 0);
  const top = apps[0];
  const topShare = total > 0 ? Math.round((top.hours / total) * 100) : 0;

  const tiles = [
    { label: 'Total tracked', value: formatHours(total) },
    { label: 'Apps tracked', value: apps.length },
    { label: 'Most played', value: top.name, sub: formatHours(top.hours) },
    { label: 'Top app share', value: `${topShare}%`, sub: 'of all tracked time' },
  ];

  return (
    <div className="tiles">
      {tiles.map(t => (
        <div className="tile" key={t.label}>
          <div className="tile-label">{t.label}</div>
          <div className="tile-value" title={String(t.value)}>{t.value}</div>
          {t.sub && <div className="tile-sub">{t.sub}</div>}
        </div>
      ))}
    </div>
  );
}
