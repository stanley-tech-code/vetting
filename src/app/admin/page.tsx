'use client';

import { useEffect, useRef, useState } from 'react';

export default function AdminDashboard() {
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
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

  // Draw Chart & Calculate KPIs
  useEffect(() => {
    if (!canvasRef.current || stats.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Resize canvas
    const container = canvas.parentElement;
    canvas.width = container ? container.offsetWidth : 600;
    canvas.height = 220;

    const maxVisits = Math.max(...stats.map(d => d.visits), 10); // Min 10 to avoid div by zero issues
    const padding = 30;

    function drawLine(points: number[], color: string) {
      if (!ctx) return;
      ctx.beginPath();
      points.forEach((p, i) => {
        const x = padding + i * ((canvas.width - padding * 2) / (Math.max(points.length - 1, 1)));
        const y = canvas.height - padding - (p / maxVisits) * (canvas.height - padding * 2);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawLine(stats.map(d => d.visits), "#33ff99");
    drawLine(stats.map(d => d.clicks), "#00b3ff");

  }, [stats]);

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
    <>
      <style jsx global>{`
        :root {
          --bg: #020b08;
          --card: #06281a;
          --accent: #33ff99;
          --muted: #8fbfb0;
        }

        body {
          margin: 0;
          background: linear-gradient(135deg, #02130c, #000);
          color: #eafff2;
          min-height: 100vh;
        }

        .dashboard-container {
             padding: 20px;
             font-family: Inter, system-ui, Arial;
        }

        .header {
          font-size: 22px;
          font-weight: 800;
          margin-bottom: 16px;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 12px;
          margin-bottom: 20px;
        }

        .card {
          background: linear-gradient(180deg, #06281a, #041a11);
          border-radius: 14px;
          padding: 16px;
          box-shadow: 0 0 0 1px rgba(51,255,153,0.15), 0 10px 30px rgba(0,0,0,.7);
        }

        .kpi-title {
          font-size: 12px;
          color: var(--muted);
        }

        .kpi-value {
          font-size: 26px;
          font-weight: 800;
          margin-top: 6px;
          color: var(--accent);
        }

        .chart-card {
          margin-bottom: 20px;
        }

        canvas {
          width: 100%;
          height: 220px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
        }

        th, td {
          padding: 10px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          text-align: left;
        }

        th {
          color: var(--muted);
          font-weight: 600;
        }

        .up { color: #3cff9c; }
        .down { color: #ff6b6b; }
      `}</style>

      <div className="dashboard-container">
        <div className="header">📊 Admin Dashboard</div>

        {/* KPI Cards */}
        <div className="grid">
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
        <div className="card chart-card" style={{ minHeight: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {loading ? (
            <div style={{ color: 'var(--muted)', fontSize: '14px' }}>Loading real-time stats...</div>
          ) : (
            <canvas ref={canvasRef} id="chart"></canvas>
          )}
        </div>

        {/* History Table */}
        <div className="card">
          <h3>History Log (Last 7 Days)</h3>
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
              ) : stats.length > 0 ? [...stats].reverse().slice(0, 7).map((d, i) => {
                const originalIndex = stats.length - 1 - i;
                const prev = stats[originalIndex - 1];
                const trendVal = prev && prev.visits > 0
                  ? ((d.visits - prev.visits) / prev.visits * 100).toFixed(1)
                  : "0.0";
                const isTrendUp = parseFloat(trendVal) >= 0;
                const dayCR = d.visits > 0 ? ((d.clicks / d.visits) * 100).toFixed(1) : "0.0";

                return (
                  <tr key={d.date}>
                    <td>{d.date}</td>
                    <td>{d.visits}</td>
                    <td>{d.clicks}</td>
                    <td>{dayCR}%</td>
                    <td className={isTrendUp ? 'up' : 'down'}>
                      {isTrendUp ? "↑" : "↓"} {Math.abs(parseFloat(trendVal))}%
                    </td>
                  </tr>
                )
              }) : (
                <tr><td colSpan={5} style={{ textAlign: 'center', color: '#8fbfb0' }}>No data yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
