import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ age: "", weight: "", height: "", gender: "male", activity: "1.2" });
  const [calories, setCalories] = useState(null);
  const [macros, setMacros] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("calorieProfile");
    if (saved) {
      const p = JSON.parse(saved);
      setProfile(p);
      calculateCalories(p);
    }
  }, []);

  const calculateCalories = (p) => {
    let bmr;
    if (p.gender === "male") {
      bmr = 10 * p.weight + 6.25 * p.height - 5 * p.age + 5;
    } else {
      bmr = 10 * p.weight + 6.25 * p.height - 5 * p.age - 161;
    }
    const tdee = bmr * parseFloat(p.activity);
    const target = Math.round(tdee - 500);
    setCalories({ bmr: Math.round(bmr), tdee: Math.round(tdee), target });
    setMacros({
      protein: Math.round((target * 0.3) / 4),
      carbs: Math.round((target * 0.4) / 4),
      fats: Math.round((target * 0.3) / 9),
    });
  };

  const handleSave = () => {
    localStorage.setItem("calorieProfile", JSON.stringify(form));
    setProfile(form);
    calculateCalories(form);
  };

  const activityLabels = {
    "1.2": "Sedentary (little/no exercise)",
    "1.375": "Lightly active (1-3 days/week)",
    "1.55": "Moderately active (3-5 days/week)",
    "1.725": "Very active (6-7 days/week)",
    "1.9": "Extra active (physical job)",
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <img src={user?.photoURL} alt="avatar" style={styles.avatar} />
        <div>
          <h2 style={styles.welcome}>Welcome, {user?.displayName?.split(" ")[0]}! 👋</h2>
          <p style={styles.sub}>Let's crush your goals today</p>
        </div>
      </div>

      {!profile ? (
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Set Up Your Profile</h3>
          <div style={styles.formGrid}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Age</label>
              <input style={styles.input} type="number" placeholder="e.g. 25" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Weight (kg)</label>
              <input style={styles.input} type="number" placeholder="e.g. 80" value={form.weight} onChange={e => setForm({ ...form, weight: e.target.value })} />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Height (cm)</label>
              <input style={styles.input} type="number" placeholder="e.g. 175" value={form.height} onChange={e => setForm({ ...form, height: e.target.value })} />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Gender</label>
              <select style={styles.input} value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Activity Level</label>
            <select style={styles.input} value={form.activity} onChange={e => setForm({ ...form, activity: e.target.value })}>
              {Object.entries(activityLabels).map(([val, label]) => (
                <option key={val} value={val}>{label}</option>
              ))}
            </select>
          </div>
          <button style={styles.btn} onClick={handleSave}>Calculate My Calories</button>
        </div>
      ) : (
        <div>
          <div style={styles.statsGrid}>
            <div style={{ ...styles.statCard, background: "#667eea" }}>
              <p style={styles.statLabel}>Daily Target</p>
              <p style={styles.statValue}>{calories?.target}</p>
              <p style={styles.statUnit}>calories</p>
            </div>
            <div style={{ ...styles.statCard, background: "#f093fb" }}>
              <p style={styles.statLabel}>Your TDEE</p>
              <p style={styles.statValue}>{calories?.tdee}</p>
              <p style={styles.statUnit}>calories</p>
            </div>
            <div style={{ ...styles.statCard, background: "#4facfe" }}>
              <p style={styles.statLabel}>Base BMR</p>
              <p style={styles.statValue}>{calories?.bmr}</p>
              <p style={styles.statUnit}>calories</p>
            </div>
          </div>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Daily Macro Targets</h3>
            <div style={styles.macroGrid}>
              <div style={styles.macroItem}>
                <div style={{ ...styles.macroDot, background: "#ff6b6b" }} />
                <p style={styles.macroLabel}>Protein</p>
                <p style={styles.macroValue}>{macros?.protein}g</p>
              </div>
              <div style={styles.macroItem}>
                <div style={{ ...styles.macroDot, background: "#feca57" }} />
                <p style={styles.macroLabel}>Carbs</p>
                <p style={styles.macroValue}>{macros?.carbs}g</p>
              </div>
              <div style={styles.macroItem}>
                <div style={{ ...styles.macroDot, background: "#48dbfb" }} />
                <p style={styles.macroLabel}>Fats</p>
                <p style={styles.macroValue}>{macros?.fats}g</p>
              </div>
            </div>
          </div>
          <button style={{ ...styles.btn, background: "#eee", color: "#333", marginTop: 10 }}
            onClick={() => { setProfile(null); setCalories(null); }}>
            Edit Profile
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: "20px", maxWidth: 600, margin: "0 auto" },
  header: { display: "flex", alignItems: "center", gap: 15, marginBottom: 25 },
  avatar: { width: 55, height: 55, borderRadius: "50%" },
  welcome: { margin: 0, fontSize: 22, color: "#333" },
  sub: { margin: 0, color: "#888", fontSize: 14 },
  card: { background: "white", borderRadius: 16, padding: 25, boxShadow: "0 4px 20px rgba(0,0,0,0.08)", marginBottom: 20 },
  cardTitle: { margin: "0 0 20px", fontSize: 18, color: "#333" },
  formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 15, marginBottom: 15 },
  formGroup: { display: "flex", flexDirection: "column", gap: 6, marginBottom: 15 },
  label: { fontSize: 13, fontWeight: "600", color: "#555" },
  input: { padding: "10px 14px", borderRadius: 8, border: "1.5px solid #ddd", fontSize: 15, outline: "none" },
  btn: { width: "100%", padding: "14px", background: "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", borderRadius: 10, fontSize: 16, fontWeight: "bold", cursor: "pointer" },
  statsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 },
  statCard: { borderRadius: 14, padding: "20px 15px", textAlign: "center", color: "white" },
  statLabel: { margin: "0 0 5px", fontSize: 12, opacity: 0.85 },
  statValue: { margin: "0 0 3px", fontSize: 28, fontWeight: "bold" },
  statUnit: { margin: 0, fontSize: 11, opacity: 0.75 },
  macroGrid: { display: "flex", justifyContent: "space-around" },
  macroItem: { textAlign: "center" },
  macroDot: { width: 40, height: 40, borderRadius: "50%", margin: "0 auto 8px" },
  macroLabel: { margin: "0 0 4px", fontSize: 13, color: "#888" },
  macroValue: { margin: 0, fontSize: 20, fontWeight: "bold", color: "#333" },
};

export default Dashboard;