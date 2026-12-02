import React from 'react';
import { Chart } from 'primereact/chart';
import { theme, tooltip } from './chartTheme';
import { formatHours } from './useTrackerData';

// Top apps keep a fixed color slot; everything past that folds into "Other".
export function buildSlices(apps) {
  const limit = theme.categorical.length;
  const top = apps.slice(0, limit).map((a, i) => ({ ...a, color: theme.categorical[i] }));
  const rest = apps.slice(limit);
  if (rest.length > 0) {
    top.push({ name: `Other (${rest.length})`, hours: rest.reduce((s, a) => s + a.hours, 0), color: theme.other });
  }
  return top;
}

export function ShareChart({ apps }) {
  const slices = buildSlices(apps);
  const total = slices.reduce((s, a) => s + a.hours, 0);

  const data = React.useMemo(() => ({
    labels: slices.map(s => s.name),
    datasets: [{
      data: slices.map(s => s.hours),
      backgroundColor: slices.map(s => s.color),
      borderColor: theme.surface,
      borderWidth: 2,
      hoverOffset: 6,
    }],
  }), [slices]);

  const options = {
    cutout: '70%',
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        ...tooltip,
        callbacks: {
          label: ctx => ` ${ctx.label}: ${formatHours(ctx.parsed)} (${Math.round((ctx.parsed / total) * 100)}%)`,
        },
      },
    },
  };

  return (
    <div className="share">
      <div className="donut">
        <Chart type="doughnut" data={data} options={options} style={{ height: '100%' }} />
        <div className="donut-center">
          <div className="donut-value">{formatHours(total)}</div>
          <div className="muted">total</div>
        </div>
      </div>
      <ul className="legend">
        {slices.map(s => (
          <li key={s.name}>
            <span className="swatch" style={{ background: s.color }} />
            <span className="legend-name">{s.name}</span>
            <span className="legend-value">{Math.round((s.hours / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
