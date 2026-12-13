import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

Chart.defaults.color = '#a99fc4';
Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.08)';

export default function ResponseTimeChart({ checks }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!checks || checks.length === 0) return;

    const validChecks = checks.filter(check => check.status === 'up');

    if (validChecks.length === 0) return;

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const labels = validChecks.map(check =>
      new Date(check.timestamp).toLocaleTimeString()
    );

    const data = validChecks.map(check => check.responseTime);

    const ctx = chartRef.current.getContext('2d');
    chartInstance.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Response Time (ms)',
          data,
          borderColor: '#a78bfa',
          backgroundColor: 'rgba(167, 139, 250, 0.18)',
          tension: 0.4,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Response Time (ms)'
            }
          },
          x: {
            title: {
              display: true,
              text: 'Time'
            }
          }
        },
        plugins: {
          tooltip: {
            callbacks: {
              title: function (tooltipItems) {
                const index = tooltipItems[0].dataIndex;
                return new Date(validChecks[index].timestamp).toLocaleString();
              }
            }
          }
        }
      }
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [checks]);

  if (!checks || checks.length === 0) {
    return <div className="text-gray-500 text-center py-10">No data available</div>;
  }

  const hasData = checks.some(check => check.status === 'up');

  if (!hasData) {
    return <div className="text-gray-500 text-center py-10">No response time data available (site may be down)</div>;
  }

  const times = checks.filter(c => c.status === 'up').map(c => c.responseTime);
  const summary = [
    ['Min', Math.min(...times), 'text-green-500'],
    ['Avg', Math.round(times.reduce((a, b) => a + b, 0) / times.length), 'text-blue-500'],
    ['Max', Math.max(...times), 'text-red-500'],
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="flex gap-6 mb-3 text-xs">
        {summary.map(([label, value, color]) => (
          <span key={label}>{label} <b className={color}>{value} ms</b></span>
        ))}
      </div>
      <div className="flex-1 min-h-0">
        <canvas ref={chartRef} />
      </div>
    </div>
  );
}