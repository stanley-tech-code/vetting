'use client';

import { useEffect, useRef, useState } from 'react';

export default function AdminDashboard() {
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState<'7d' | '30' | 'all'>('7d');
  const [hoverData, setHoverData] = useState<any | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    setLoading(true);
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => {
        const sorted = data.sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime());
        setStats(sorted);
      })
      .catch(err => console.error("Failed to load stats", err))
      .finally(() => setLoading(false));
  }, []);

  // Processed stats based on range
  const filteredStats = stats.slice(range === '7d' ? -7 : range === '30' ? -30 : 0);

  // Draw Chart
  useEffect(() => {
    if (!canvasRef.current || filteredStats.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // High DPI Canvas setup
    const dpr = window.devicePixelRatio || 1;
    const container = canvas.parentElement;
    const width = container ? container.offsetWidth : 600;
    const height = 220;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);

    const padding = { top: 20, right: 30, bottom: 40, left: 40 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    const maxVal = Math.max(...filteredStats.map(d => Math.max(d.visits, d.clicks)), 10);

    function getPos(index: number, value: number) {
      const x = padding.left + (index * (chartWidth / (Math.max(filteredStats.length - 1, 1))));
      const y = height - padding.bottom - (value / maxVal) * chartHeight;
      return { x, y };
    }

    function drawSmoothedLine(dataKeys: string[], color: string, gradientColor: string) {
      if (!ctx) return;

      // 1. Draw Area Gradient
      ctx.beginPath();
      const first = getPos(0, filteredStats[0][dataKeys[0]]);
      ctx.moveTo(padding.left, height - padding.bottom);
      ctx.lineTo(first.x, first.y);

      for (let i = 0; i < filteredStats.length - 1; i++) {
        const p0 = getPos(i, filteredStats[i][dataKeys[0]]);
        const p1 = getPos(i + 1, filteredStats[i + 1][dataKeys[0]]);
        const cpX = (p0.x + p1.x) / 2;
        ctx.bezierCurveTo(cpX, p0.y, cpX, p1.y, p1.x, p1.y);
      }

      ctx.lineTo(width - padding.right, height - padding.bottom);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom);
      grad.addColorStop(0, gradientColor + "44");
      grad.addColorStop(1, gradientColor + "00");
      ctx.fillStyle = grad;
      ctx.fill();

      // 2. Draw Stroke
      ctx.beginPath();
      ctx.moveTo(first.x, first.y);
      for (let i = 0; i < filteredStats.length - 1; i++) {
        const p0 = getPos(i, filteredStats[i][dataKeys[0]]);
        const p1 = getPos(i + 1, filteredStats[i + 1][dataKeys[0]]);
        const cpX = (p0.x + p1.x) / 2;
        ctx.bezierCurveTo(cpX, p0.y, cpX, p1.y, p1.x, p1.y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.stroke();

      // 3. Draw Dots
      filteredStats.forEach((d, i) => {
        const p = getPos(i, d[dataKeys[0]]);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#02130c";
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    }

    // Clear and draw grid
    ctx.clearRect(0, 0, width, height);

    // Y-Axis labels
    ctx.fillStyle = "#8fbfb0";
    ctx.font = "10px Inter";
    ctx.fillText(maxVal.toString(), 5, padding.top + 5);
    ctx.fillText((maxVal / 2).toFixed(0), 5, padding.top + chartHeight / 2 + 5);

    drawSmoothedLine(['visits'], "#33ff99", "#33ff99");
    drawSmoothedLine(['clicks'], "#00b3ff", "#00b3ff");

  }, [filteredStats, range]);

  // Handle Mouse Move for Tooltip
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (filteredStats.length === 0 || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;

    const padding = { left: 40, right: 30 };
    const chartWidth = rect.width - padding.left - padding.right;
    const index = Math.round(((x - padding.left) / chartWidth) * (filteredStats.length - 1));

    if (index >= 0 && index < filteredStats.length) {
      setHoverData({ ...filteredStats[index], x: e.clientX, y: e.clientY });
    }
  };

  // KPIs
  const todayStr = new Date().toISOString().split('T')[0];
  const todayStats = stats.find(s => s.date === todayStr) || { visits: 0, clicks: 0 };

  // Yesterday for trend
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];
  const yestStats = stats.find(s => s.date === yesterdayStr) || { visits: 0 };

  const todayVisits = todayStats.visits;
  const todayClaims = todayStats.clicks;
  const cr = todayVisits > 0 ? ((todayClaims / todayVisits) * 100).toFixed(1) : "0.0";

  // Trend
  const visitDiff = todayVisits - yestStats.visits;
  const trend = yestStats.visits > 0
    ? ((visitDiff / yestStats.visits) * 100).toFixed(1)
    : (todayVisits > 0 ? "+100.0" : "0.0");
  const isUp = parseFloat(trend) >= 0;

  return (
    <div className="dashboard-body" onMouseLeave={() => setHoverData(null)}>
      <div className="dashboard-container">
        <div className="header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>📊 Admin Dashboard</span>
          <div className="range-picker">
            <button className={range === '7d' ? 'active' : ''} onClick={() => setRange('7d')}>7D</button>
            <button className={range === '30' ? 'active' : ''} onClick={() => setRange('30')}>30D</button>
            <button className={range === 'all' ? 'active' : ''} onClick={() => setRange('all')}>All</button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid">
          {/* ... (keep existing KPI cards) */}
          <div className="card">
            <div className="kpi-title">Today Visits</div>
            <div className="kpi-value" id="visits">{loading ? "..." : todayVisits.toLocaleString()}</div>
          </div>
          <div className="card">
            <div className="kpi-title">Today Claims</div>
            <div className="kpi-value" id="claims">{loading ? "..." : todayClaims.toLocaleString()}</div>
          </div>
          <div className="card">
            <div className="kpi-title">Conversion Rate</div>
            <div className="kpi-value" id="cr">{loading ? "..." : cr + "%"}</div>
          </div>
          <div className="card">
            <div className="kpi-title">Vs Yesterday</div>
            <div className={`kpi-value ${loading ? '' : (isUp ? 'up' : 'down')}`} id="trend">
              {loading ? "..." : (isUp ? '↑' : '↓') + " " + Math.abs(parseFloat(trend)) + "%"}
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="card chart-card" style={{ minHeight: '260px', position: 'relative' }}>
          <div className="chart-header">
            <div className="legend">
              <span className="dot visits"></span> Visits
              <span className="dot clicks" style={{ marginLeft: '12px' }}></span> Claims
            </div>
          </div>
          {loading ? (
            <div className="loading-overlay">Loading real-time stats...</div>
          ) : (
            <canvas ref={canvasRef} id="chart" onMouseMove={handleMouseMove}></canvas>
          )}

          {/* Tooltip */}
          {hoverData && (
            <div className="chart-tooltip" style={{ top: 60, left: '50%', transform: 'translateX(-50%)' }}>
              <div className="tooltip-date">{new Date(hoverData.date).toLocaleDateString()}</div>
              <div className="tooltip-row">
                <span>Visits:</span> <strong>{hoverData.visits}</strong>
              </div>
              <div className="tooltip-row">
                <span>Claims:</span> <strong>{hoverData.clicks}</strong>
              </div>
            </div>
          )}
        </div>

        {/* History Table */}
        <div className="card">
          <h3>History Log</h3>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Visits</th>
                <th>Claims</th>
                <th>CR %</th>
                <th>Trend</th>
              </tr>
            </thead>
            <tbody id="history">
              {loading ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: '40px', color: '#8fbfb0' }}>Loading history...</td></tr>
              ) : filteredStats.length > 0 ? [...filteredStats].reverse().slice(0, 10).map((d, i) => {
                const originalIndex = filteredStats.length - 1 - i;
                const prev = filteredStats[originalIndex - 1];
                const trendVal = prev && prev.visits > 0
                  ? (((d.visits - prev.visits) / prev.visits) * 100).toFixed(1)
                  : "0";
                const isTrendUp = parseFloat(trendVal) >= 0;

                return (
                  <tr key={d.date}>
                    <td>{new Date(d.date).toLocaleDateString()}</td>
                    <td>{d.visits.toLocaleString()}</td>
                    <td>{d.clicks.toLocaleString()}</td>
                    <td>{d.visits > 0 ? ((d.clicks / d.visits) * 100).toFixed(1) : "0"}%</td>
                    <td className={isTrendUp ? 'up' : 'down'}>
                      {isTrendUp ? '↑' : '↓'} {Math.abs(parseFloat(trendVal))}%
                    </td>
                  </tr>
                );
              }) : (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: '20px' }}>No stats available</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
