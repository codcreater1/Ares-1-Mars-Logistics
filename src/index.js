const express = require('express');
const { pool, initDB } = require('./db');
const { startSimulation } = require('./simulator');

const app = express();

const runServer = async () => {
  await initDB();
  startSimulation();

  app.get('/', async (req, res) => {
    try {
      const result = await pool.query('SELECT * FROM mars_fleet_logs ORDER BY timestamp DESC LIMIT 15');
      const stats = await pool.query('SELECT COUNT(*) as total, AVG(efficiency_score) as avg_score FROM mars_fleet_logs');
      
      const rows = result.rows.map(r => `
        <tr>
          <td><span class="rover-id">${r.rover_id}</span></td>
          <td>${r.origin_base} <span style="color:#f97316">→</span> ${r.destination_base}</td>
          <td style="color:#94a3b8">${r.resource_type}</td>
          <td>
            <div style="width:80px; background:#1e293b; height:6px; border-radius:3px; overflow:hidden;">
              <div style="width:${r.resource_level}%; background:${r.resource_level < 50 ? '#ef4444' : '#0ea5e9'}; height:100%;"></div>
            </div>
          </td>
          <td><span class="weather-tag ${r.weather_event.toLowerCase().replace(' ', '-')}">${r.weather_event}</span></td>
          <td><b style="color:${r.efficiency_score > 7 ? '#10b981' : '#f59e0b'}">${r.efficiency_score}/10</b></td>
          <td style="color:${r.incident_report !== 'Nominal' ? '#ef4444' : '#64748b'}">${r.incident_report}</td>
          <td><span class="badge ${r.mission_status.toLowerCase().replace(' ', '-')}">${r.mission_status}</span></td>
        </tr>
      `).join('');

      res.send(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Ares-1 | Mars Command Center</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Inter:wght@300;600&display=swap');
            body { background: #030712; color: #f1f5f9; font-family: 'Inter', sans-serif; padding: 40px; margin: 0; }
            .container { max-width: 1200px; margin: auto; }
            .stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 30px; }
            .stat-card { background: rgba(17, 24, 39, 0.7); border: 1px solid rgba(30, 41, 59, 0.5); padding: 20px; border-radius: 12px; backdrop-filter: blur(8px); text-align:center; }
            .stat-card label { color: #64748b; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; }
            .stat-card div { font-size: 28px; font-weight: bold; margin-top: 8px; color: #38bdf8; font-family: 'JetBrains Mono'; }
            .terminal { background: rgba(15, 23, 42, 0.9); border: 1px solid rgba(56, 189, 248, 0.2); border-radius: 12px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
            .term-header { padding: 20px; border-bottom: 1px solid rgba(30, 41, 59, 0.5); display: flex; justify-content: space-between; align-items: center; background: rgba(30, 41, 59, 0.3); }
            table { width: 100%; border-collapse: collapse; font-family: 'JetBrains Mono'; }
            th { text-align: left; padding: 15px; color: #64748b; font-size: 11px; text-transform: uppercase; border-bottom: 1px solid #1e293b; }
            td { padding: 15px; border-bottom: 1px solid #111827; font-size: 13px; }
            .badge { padding: 3px 8px; border-radius: 4px; font-size: 10px; font-weight: bold; text-transform: uppercase; }
            .in-transit { background: rgba(16, 185, 129, 0.1); color: #10b981; border: 1px solid #10b981; }
            .alert { background: rgba(239, 68, 68, 0.1); color: #ef4444; border: 1px solid #ef4444; }
            .weather-tag { font-size: 11px; color: #94a3b8; }
            .sandstorm { color: #f97316; } .solar-flare { color: #f59e0b; }
            .live-dot { height: 8px; width: 8px; background: #10b981; border-radius: 50%; display: inline-block; animation: blink 2s infinite; }
            @keyframes blink { 0% { opacity: 1; } 50% { opacity: 0.3; } 100% { opacity: 1; } }
          </style>
          <script>setTimeout(() => location.reload(), 3500);</script>
        </head>
        <body>
          <div class="container">
            <h1 style="font-size: 22px; letter-spacing: -1px; margin-bottom: 30px;">[ ARES-1 COMMAND TERMINAL ] <span style="font-weight:100; color:#475569">Mars Colony v2.4</span></h1>
            <div class="stats-grid">
              <div class="stat-card"><label>Mission Data Points</label><div>${stats.rows[0].total}</div></div>
              <div class="stat-card"><label>Fleet Avg. Efficiency</label><div>${parseFloat(stats.rows[0].avg_score || 0).toFixed(2)}</div></div>
              <div class="stat-card"><label>Relay Status</label><div style="color:#10b981">ACTIVE</div></div>
            </div>
            <div class="terminal">
              <div class="term-header">
                <div style="font-family: 'JetBrains Mono'; font-size: 13px;">ROVER_FLEET_LOGS_STREAM</div>
                <div style="font-size: 11px; font-weight: bold;"><span class="live-dot"></span> LIVE TELEMETRY</div>
              </div>
              <table>
                <thead>
                  <tr><th>ROVER</th><th>ROUTE</th><th>RES.</th><th>LVL</th><th>WEATHER</th><th>EFF.</th><th>REPORT</th><th>STATUS</th></tr>
                </thead>
                <tbody>${rows}</tbody>
              </table>
            </div>
          </div>
        </body>
        </html>
      `);
    } catch (err) {
      res.status(500).send("Comms Blackout: Database sync lost.");
    }
  });

  app.listen(3000);
};

runServer();
