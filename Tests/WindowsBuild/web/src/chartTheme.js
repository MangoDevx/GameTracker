// Shared chart styling. Values mirror the CSS custom properties in App.css.
export const theme = {
  surface: '#1c1f26',
  text: '#e8eaee',
  textMuted: '#9aa1ad',
  grid: 'rgba(255, 255, 255, 0.07)',
  font: "'Segoe UI', system-ui, -apple-system, sans-serif",
  // Single series (magnitude): one hue.
  primary: '#338ced',
  // Categorical slots, assigned in fixed order. Slot 7 is "Other".
  categorical: ['#338ced', '#e76624', '#00a888', '#d28e05', '#e24d8b', '#0aac23'],
  other: '#5b616d',
};

export const tooltip = {
  backgroundColor: '#2a2e37',
  borderColor: 'rgba(255, 255, 255, 0.12)',
  borderWidth: 1,
  titleColor: theme.text,
  bodyColor: theme.text,
  padding: 10,
  cornerRadius: 8,
  displayColors: true,
  boxPadding: 4,
  titleFont: { family: theme.font, weight: '600' },
  bodyFont: { family: theme.font },
};
