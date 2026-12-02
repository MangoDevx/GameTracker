import React from 'react';
import { Chart } from 'primereact/chart';
import { theme, tooltip } from './chartTheme';
import { formatHours } from './useTrackerData';

const MAX_BARS = 10;

// Ranked horizontal bars: one series, so one color and no legend.
export function HoursChart({ apps }) {
  const shown = apps.slice(0, MAX_BARS);

  const data = React.useMemo(() => ({
    labels: shown.map(a => a.name),
    datasets: [{
      label: 'Hours',
      data: shown.map(a => a.hours),
      backgroundColor: theme.primary,
      hoverBackgroundColor: '#519ced',
      borderRadius: { topRight: 4, bottomRight: 4 },
      borderSkipped: false,
      barThickness: 18,
    }],
  }), [shown]);

  const options = {
    indexAxis: 'y',
    maintainAspectRatio: false,
    animation: { duration: 400 },
    plugins: {
      legend: { display: false },
      tooltip: {
        ...tooltip,
        displayColors: false,
        callbacks: { label: ctx => formatHours(ctx.parsed.x) },
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        grid: { color: theme.grid, drawBorder: false },
        ticks: { color: theme.textMuted, font: { family: theme.font }, callback: v => `${v} h` },
      },
      y: {
        grid: { display: false, drawBorder: false },
        ticks: { color: theme.text, font: { family: theme.font, size: 13 } },
      },
    },
  };

  return (
    <div style={{ height: Math.max(220, shown.length * 34 + 40) }}>
      <Chart type="bar" data={data} options={options} style={{ height: '100%' }} />
    </div>
  );
}
