import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import MealLogger from "./pages/MealLogger";
import DietTips from "./pages/DietTips";
import Progress from "./pages/Progress";

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/" />;
}

function NavBar() {
  const { logout } = useAuth();
  const navStyle = ({ isActive }) => ({
    ...styles.navItem,
    ...(isActive ? styles.navItemActive : {}),
  });

  return (
    <div style={styles.navbar}>
      <NavLink to="/dashboard" style={navStyle}>
        <span style={styles.navIcon}>🏠</span>
        <span style={styles.navLabel}>Home</span>
      </NavLink>
      <NavLink to="/meals" style={navStyle}>
        <span style={styles.navIcon}>🍽️</span>
        <span style={styles.navLabel}>Meals</span>
      </NavLink>
      <NavLink to="/tips" style={navStyle}>
        <span style={styles.navIcon}>💡</span>
        <span style={styles.navLabel}>Tips</span>
      </NavLink>
      <NavLink to="/progress" style={navStyle}>
        <span style={styles.navIcon}>📈</span>
        <span style={styles.navLabel}>Progress</span>
      </NavLink>
      <button onClick={logout} style={styles.logoutBtn}>
        <span style={styles.navIcon}>🚪</span>
        <span style={styles.navLabel}>Logout</span>
      </button>
    </div>
  );
}

function AppContent() {
  const { user } = useAuth();
  return (
    <div style={styles.app}>
      <div style={styles.content}>
        <Routes>
          <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Login />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/meals" element={<PrivateRoute><MealLogger /></PrivateRoute>} />
          <Route path="/tips" element={<PrivateRoute><DietTips /></PrivateRoute>} />
          <Route path="/progress" element={<PrivateRoute><Progress /></PrivateRoute>} />
        </Routes>
      </div>
      {user && <NavBar />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

const styles = {
  app: { minHeight: "100vh", background: "#f8f9fa", paddingBottom: 80 },
  content: { maxWidth: 600, margin: "0 auto" },
  navbar: {
    position: "fixed", bottom: 0, left: 0, right: 0,
    background: "white", display: "flex", justifyContent: "space-around",
    alignItems: "center", padding: "10px 0",
    boxShadow: "0 -4px 20px rgba(0,0,0,0.08)", zIndex: 100,
  },
  navItem: {
    display: "flex", flexDirection: "column", alignItems: "center",
    textDecoration: "none", color: "#aaa", fontSize: 11, gap: 3,
    padding: "5px 15px", borderRadius: 10,
  },
  navItemActive: { color: "#667eea" },
  navIcon: { fontSize: 22 },
  navLabel: { fontSize: 11, fontWeight: "600" },
  logoutBtn: {
    display: "flex", flexDirection: "column", alignItems: "center",
    background: "none", border: "none", color: "#aaa",
    fontSize: 11, gap: 3, padding: "5px 15px", cursor: "pointer",
  },
};

export default App;