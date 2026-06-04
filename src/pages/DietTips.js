import React, { useState } from "react";

function DietTips() {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [goal, setGoal] = useState("weight loss");

  const generateTips = async () => {
    setLoading(true);
    setTips([]);

    const profile = localStorage.getItem("calorieProfile");
    const p = profile ? JSON.parse(profile) : null;

    const prompt = p
      ? `Give me 6 specific, practical diet tips for ${goal} for a ${p.age} year old ${p.gender} who weighs ${p.weight}kg and is ${p.height}cm tall. Format each tip as a short title followed by a colon and explanation. Keep each tip under 2 sentences.`
      : `Give me 6 practical diet tips for ${goal}. Format each tip as a short title followed by a colon and explanation. Keep each tip under 2 sentences.`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await response.json();
      const text = data.content[0].text;
      const lines = text.split("\n").filter(l => l.trim() !== "");
      setTips(lines);
    } catch (error) {
      setTips(["Failed to load tips. Please try again."]);
    }
    setLoading(false);
  };

  const icons = ["🥦", "💧", "🏃", "🍳", "😴", "🥗"];
  const colors = ["#ff6b6b", "#4facfe", "#43e97b", "#f7971e", "#a18cd1", "#fda085"];

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>AI Diet Tips</h2>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>What is your goal?</h3>
        <div style={styles.goalGrid}>
          {["weight loss", "muscle gain", "maintenance", "healthy eating"].map(g => (
            <button
              key={g}
              style={{ ...styles.goalBtn, ...(goal === g ? styles.goalBtnActive : {}) }}
              onClick={() => setGoal(g)}
            >
              {g}
            </button>
          ))}
        </div>
        <button style={styles.btn} onClick={generateTips} disabled={loading}>
          {loading ? "Generating tips..." : "Get My Personalized Tips"}
        </button>
      </div>

      {tips.length > 0 && (
        <div>
          {tips.map((tip, i) => {
            const parts = tip.split(":");
            const tipTitle = parts[0].replace(/^\d+\.\s*/, "").replace(/\*\*/g, "").trim();
            const tipBody = parts.slice(1).join(":").trim();
            return (
              <div key={i} style={styles.tipCard}>
                <div style={{ ...styles.tipIcon, background: colors[i % colors.length] }}>
                  {icons[i % icons.length]}
                </div>
                <div style={styles.tipContent}>
                  <p style={styles.tipTitle}>{tipTitle}</p>
                  {tipBody && <p style={styles.tipBody}>{tipBody}</p>}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!loading && tips.length === 0 && (
        <div style={styles.emptyState}>
          <p style={styles.emptyIcon}>🤖</p>
          <p style={styles.emptyText}>Select your goal and tap the button to get personalized AI diet tips!</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: 20, maxWidth: 600, margin: "0 auto" },
  title: { fontSize: 24, color: "#333", marginBottom: 20 },
  card: { background: "white", borderRadius: 16, padding: 20, boxShadow: "0 4px 20px rgba(0,0,0,0.08)", marginBottom: 20 },
  cardTitle: { margin: "0 0 15px", fontSize: 16, color: "#333" },
  goalGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 15 },
  goalBtn: { padding: "10px", borderRadius: 8, border: "2px solid #ddd", background: "white", cursor: "pointer", fontSize: 13, fontWeight: "600", color: "#555", textTransform: "capitalize" },
  goalBtnActive: { border: "2px solid #667eea", background: "#f0f0ff", color: "#667eea" },
  btn: { width: "100%", padding: 13, background: "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", borderRadius: 10, fontSize: 15, fontWeight: "bold", cursor: "pointer" },
  tipCard: { background: "white", borderRadius: 14, padding: 18, boxShadow: "0 4px 20px rgba(0,0,0,0.08)", marginBottom: 12, display: "flex", alignItems: "flex-start", gap: 15 },
  tipIcon: { width: 44, height: 44, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 },
  tipContent: { flex: 1 },
  tipTitle: { margin: "0 0 5px", fontWeight: "700", color: "#333", fontSize: 15 },
  tipBody: { margin: 0, color: "#666", fontSize: 14, lineHeight: 1.5 },
  emptyState: { textAlign: "center", padding: 40 },
  emptyIcon: { fontSize: 60, margin: "0 0 15px" },
  emptyText: { color: "#888", fontSize: 15, lineHeight: 1.6 },
};

export default DietTips;