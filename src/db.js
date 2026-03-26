const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'user123',
  password: process.env.DB_PASSWORD || 'password123',
  database: process.env.DB_NAME || 'testdb',
  port: 5432,
});

const initDB = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS mars_fleet_logs (
      id SERIAL PRIMARY KEY,
      rover_id TEXT NOT NULL,
      origin_base TEXT,
      destination_base TEXT,
      resource_type TEXT,
      resource_level INTEGER,
      weather_event TEXT,
      efficiency_score DECIMAL,
      incident_report TEXT DEFAULT 'Nominal',
      mission_status TEXT,
      timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  try {
    await pool.query(query);
    console.log("Mars Control: Database sync successful.");
  } catch (err) {
    console.error("Critical: Database sync failed!", err);
  }
};

module.exports = { pool, initDB };