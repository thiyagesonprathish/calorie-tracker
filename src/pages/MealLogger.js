import React, { useState, useEffect } from "react";

function MealLogger() {
  const [meals, setMeals] = useState([]);
  const [form, setForm] = useState({ name: "", calories: "" });
  const [target, setTarget] = useState(2000);

  useEffect(() => {
    const saved = localStorage.getItem("meals_today");
    if (saved) setMeals(JSON.parse(saved));
    const profile = localStorage.getItem("calorieProfile");
    if (profile) {
      const p = JSON.parse(profile);
      let bmr = p.gender === "male"
        ? 10 * p.weight + 6.25 * p.height - 5 * p.age + 5
        : 10 * p.weight + 6.25 * p.height - 5 * p.age - 161;
      setTarget(Math.round(bmr * parseFloat(p.activity) - 500));
    }
  }, []);

  const saveMeals = (updated) => {
    setMeals(updated);
    localStorage.setItem("meals_today", JSON.stringify(updated));
  };

  const addMeal = () => {
    if (!form.name || !form.calories) return;
    const updated = [...meals, { ...form, id: Date.now() }];
    saveMeals(updated);
    setForm({ name: "", calories: "" });
  };

  const deleteMeal = (id) => saveMeals(meals.filter(m => m.id !== id));

  const totalCalories = meals.reduce((sum, m) => sum + Number(m.calories), 0);
  const remaining = target - totalCalories;
  const progress = Math.min((totalCalories / target) * 100, 100);
  const progressColor = progress > 100 ? "#ff4757" : progress > 80 ? "#ffa502" : "#2ed573";

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Meal Logger</h2>

      <div style={styles.card}>
        <div style={styles.progressHeader}>
          <span style={styles.progressText}>{totalCalories} / {target} kcal</span>
          <span style={{ color: remaining >= 0 ? "#2ed573" : "#ff4757", fontWeight: "bold" }}>
            {remaining >= 0 ? `${remaining} remaining` : `${Math.abs(remaining)} over`}
          </span>
        </div>
        <div style={styles.progressBar}>
          <div style={{ ...styles.progressFill, width: `${progress}%`, background: progressColor }} />
        </div>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Add a Meal</h3>
        <input
          style={styles.input}
          placeholder="Meal name (e.g. Rice and curry)"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <input
          style={styles.input}
          type="number"
          placeholder="Calories (e.g. 450)"
          value={form.calories}
          onChange={e => setForm({ ...form, calories: e.target.value })}
        />
        <button style={styles.btn} onClick={addMeal}>Add Meal</button>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Today's Meals</h3>
        {meals.length === 0 ? (
          <p style={styles.empty}>No meals logged yet. Add your first meal!</p>
        ) : (
          meals.map(meal => (
            <div key={meal.id} style={styles.mealItem}>
              <div>
                <p style={styles.mealName}>{meal.name}</p>
                <p style={styles.mealCal}>{meal.calories} kcal</p>
              </div>
              <button style={styles.deleteBtn} onClick={() => deleteMeal(meal.id)}>X</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: 20, maxWidth: 600, margin: "0 auto" },
  title: { fontSize: 24, color: "#333", marginBottom: 20 },
  card: { background: "white", borderRadius: 16, padding: 20, boxShadow: "0 4px 20px rgba(0,0,0,0.08)", marginBottom: 20 },
  cardTitle: { margin: "0 0 15px", fontSize: 16, color: "#333" },
  progressHeader: { display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 14 },
  progressText: { color: "#555", fontWeight: "600" },
  progressBar: { height: 14, background: "#f0f0f0", borderRadius: 10, overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: 10, transition: "width 0.5s ease" },
  input: { width: "100%", padding: "12px 14px", borderRadius: 8, border: "1.5px solid #ddd", fontSize: 15, marginBottom: 12, boxSizing: "border-box", outline: "none" },
  btn: { width: "100%", padding: 13, background: "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", borderRadius: 10, fontSize: 15, fontWeight: "bold", cursor: "pointer" },
  mealItem: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f0f0f0" },
  mealName: { margin: 0, fontWeight: "600", color: "#333" },
  mealCal: { margin: 0, fontSize: 13, color: "#888" },
  deleteBtn: { background: "#ff4757", border: "none", color: "white", borderRadius: 6, padding: "6px 10px", cursor: "pointer", fontWeight: "bold" },
  empty: { color: "#aaa", textAlign: "center", padding: 20 },
};

export default MealLogger;