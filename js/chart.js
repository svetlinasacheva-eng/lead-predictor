const GRID = 'rgba(148, 160, 179, 0.15)';
const TEXT = '#e6eaf1';

// Later stages are drawn on top (lower order) and slightly thinner.
const SERIES = [
  { key: 'prospects', label: 'Prospects', color: '#667080', order: 3, barPercentage: 0.9 },
  { key: 'leads', label: 'Leads', color: '#8992a2', order: 2, barPercentage: 0.72 },
  { key: 'customers', label: 'Customers', color: '#b7becd', order: 1, barPercentage: 0.68 },
];

const formatPeople = (value) => Math.round(value).toLocaleString('en');

export function createChart(canvas) {
  // The calculator still works if the Chart.js CDN is unreachable.
  if (!window.Chart) return { update() {} };

  const chart = new window.Chart(canvas, {
    type: 'bar',
    data: {
      labels: [],
      datasets: SERIES.map(({ key, label, color, order, barPercentage }) => ({
        label,
        order,
        barPercentage,
        categoryPercentage: 1,
        grouped: false, // overlap from zero instead of sitting side by side
        backgroundColor: color,
        parsing: { xAxisKey: key, yAxisKey: 'month' },
        data: [],
      })),
    },
    options: {
      indexAxis: 'y',
      maintainAspectRatio: false,
      interaction: { mode: 'index', axis: 'y', intersect: false },
      scales: {
        x: {
          beginAtZero: true,
          grid: { color: GRID },
          ticks: { color: TEXT, precision: 0, callback: (value) => `${formatPeople(value)} people` },
        },
        y: {
          title: { display: true, text: 'Months', color: TEXT },
          grid: { color: GRID },
          ticks: { color: TEXT },
        },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          displayColors: false,
          backgroundColor: '#667080',
          borderColor: TEXT,
          borderWidth: 1,
          itemSort: (a, b) => a.datasetIndex - b.datasetIndex,
          callbacks: {
            title: ([item]) => `Month #${item.label}`,
            label: (item) => `${item.dataset.label}: ${formatPeople(item.parsed.x)}`,
          },
        },
      },
    },
  });

  return {
    update(rows) {
      chart.data.labels = rows.map((row) => row.month);
      for (const dataset of chart.data.datasets) dataset.data = rows;
      chart.update();
    },
  };
}
