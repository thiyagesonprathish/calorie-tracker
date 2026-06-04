import React, { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

function Progress() {
  const [weightLog, setWeightLog] = useState([]);
  const [newWeight, setNewWeight] = useState("");
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const savedWeight = localStorage.getItem("weightLog");
    if (savedWeight) setWeightLog(JSON.parse(savedWeight));
    const savedStreak = localStorage.getItem("streak");
    if (savedStreak) setStreak(Number(savedStreak));
  }, []);

  const addWeight = () => {
    if (!newWeight) return;
    const entry = {
      date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
      weight: parseFloat(newWeight),
    };
    const updated = [...weightLog, entry];
    setWeightLog(updated);
    localStorage.setItem("weightLog", JSON.stringify(updated));
    const newStreak = streak + 1;
    setStreak(newStreak);
    localStorage.setItem("streak", newStreak);
    setNewWeight("");
  };

  const totalLost = weightLog.length >= 2
    ? (weightLog[0].weight - weightLog[weightLog.length - 1].weight).toFixed(1)
    : 0;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>My Progress</h2>

      <div style={styles.statsGrid}>
        <div style={{ ...styles.statCard, background: "#667eea" }}>
          <p style={styles.statLabel}>Day Streak</p>
          <p style={styles.statValue}>{streak}</p>
        </div>
        <div style={{ ...styles.statCard, background: "#2ed573" }}>
          <p style={styles.statLabel}>Total Lost</p>
          <p style={styles.statValue}>{totalLost}kg</p>
        </div>
        <div style={{ ...styles.statCard, background: "#f093fb" }}>
          <p style={styles.statLabel}>Entries</p>
          <p style={styles.statValue}>{weightLog.length}</p>
        </div>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Log Today's Weight</h3>
        <div style={styles.row}>
          <input
            style={styles.input}
            type="number"
            placeholder="e.g. 94.5"
            value={newWeight}
            onChange={e => setNewWeight(e.target.value)}
          />
          <button style={styles.btn} onClick={addWeight}>Log</button>
        </div>
      </div>

      {weightLog.length >= 2 && (
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Weight Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={weightLog}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} />
              <YAxis domain={["auto", "auto"]} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#667eea"
                strokeWidth={3}
                dot={{ fill: "#667eea", r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {weightLog.length < 2 && (
        <div style={styles.emptyState}>
          <p style={styles.emptyIcon}>📊</p>
          <p style={styles.emptyText}>Log your weight for at least 2 days to see your progress chart!</p>
        </div>
      )}

      {weightLog.length > 0 && (
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Weight History</h3>
          {[...weightLog].reverse().map((entry, i) => (
            <div key={i} style={styles.historyItem}>
              <span style={styles.historyDate}>{entry.date}</span>
              <span style={styles.historyWeight}>{entry.weight} kg</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: 20, maxWidth: 600, margin: "0 auto" },
  title: { fontSize: 24, color: "#333", marginBottom: 20 },
  statsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 },
  statCard: { borderRadius: 14, padding: "18px 10px", textAlign: "center", color: "white" },
  statLabel: { margin: "0 0 6px", fontSize: 12, opacity: 0.85 },
  statValue: { margin: 0, fontSize: 26, fontWeight: "bold" },
  card: { background: "white", borderRadius: 16, padding: 20, boxShadow: "0 4px 20px rgba(0,0,0,0.08)", marginBottom: 20 },
  cardTitle: { margin: "0 0 15px", fontSize: 16, color: "#333" },
  row: { display: "flex", gap: 10 },
  input: { flex: 1, padding: "12px 14px", borderRadius: 8, border: "1.5px solid #ddd", fontSize: 15, outline: "none" },
  btn: { padding: "12px 20px", background: "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", borderRadius: 10, fontSize: 15, fontWeight: "bold", cursor: "pointer" },
  emptyState: { textAlign: "center", padding: 30 },
  emptyIcon: { fontSize: 50, margin: "0 0 10px" },
  emptyText: { color: "#888", fontSize: 14 },
  historyItem: { display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f5f5f5" },
  historyDate: { color: "#888", fontSize: 14 },
  historyWeight: { fontWeight: "700", color: "#333" },
};

export default Progress;