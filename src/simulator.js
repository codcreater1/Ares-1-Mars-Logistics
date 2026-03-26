const { pool } = require('./db');

const bases = ["Ares-1 Prime", "Valles Base", "Olympus Outpost", "Curiosity Lab", "Hellos Station"];
const resourceTypes = ["Oxygen", "Water Ice", "Regolith", "Energy Cells"];
const weatherEvents = ["Clear Skies", "Dust Devil", "Sandstorm", "Solar Flare"];
const incidents = ["Nominal", "Nominal", "Nominal", "Sensor Lag", "Wheel Damage", "Comms Lag"];

const startSimulation = () => {
  console.log("Mars Logic: Simulation engine engaged.");

  setInterval(async () => {
    const origin = bases[Math.floor(Math.random() * bases.length)];
    const destination = bases.filter(b => b !== origin)[Math.floor(Math.random() * (bases.length - 1))];
    const resource = resourceTypes[Math.floor(Math.random() * resourceTypes.length)];
    const weather = weatherEvents[Math.floor(Math.random() * weatherEvents.length)];
    const resourceLevel = Math.floor(Math.random() * 60) + 40;

    // Smart Efficiency Algorithm
    let score = (resourceLevel / 100) * 10;
    if (weather === "Sandstorm") score -= 4.2;
    if (weather === "Solar Flare") score -= 2.8;
    if (resource === "Oxygen") score += 0.8;
    const finalScore = Math.max(1.2, Math.min(10, score)).toFixed(1);

    const incident = incidents[Math.floor(Math.random() * incidents.length)];
    const status = incident === "Nominal" ? "In Transit" : "Alert";

    try {
      await pool.query(
        'INSERT INTO mars_fleet_logs (rover_id, origin_base, destination_base, resource_type, resource_level, weather_event, efficiency_score, incident_report, mission_status) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)',
        [`RVR-${Math.floor(100 + Math.random() * 899)}`, origin, destination, resource, resourceLevel, weather, finalScore, incident, status]
      );
    } catch (err) {
      console.error("Engine Error:", err.message);
    }
  }, 3500);
};

module.exports = { startSimulation };