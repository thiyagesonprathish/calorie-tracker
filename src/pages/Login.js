import React from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const { loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await loginWithGoogle();
      navigate("/dashboard");
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logo}>🔥</div>
        <h1 style={styles.title}>Calorie Tracker</h1>
        <p style={styles.subtitle}>Your personal weight loss trainer</p>
        <button onClick={handleLogin} style={styles.googleBtn}>
          <img
            src="https://www.google.com/favicon.ico"
            alt="Google"
            style={{ width: 20, marginRight: 10 }}
          />
          Sign in with Google
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    background: "white",
    borderRadius: 20,
    padding: "50px 40px",
    textAlign: "center",
    boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
    maxWidth: 400,
    width: "90%",
  },
  logo: { fontSize: 60, marginBottom: 10 },
  title: { fontSize: 28, fontWeight: "bold", color: "#333", margin: "10px 0" },
  subtitle: { color: "#888", marginBottom: 30, fontSize: 16 },
  googleBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    padding: "14px 20px",
    border: "2px solid #ddd",
    borderRadius: 10,
    background: "white",
    fontSize: 16,
    cursor: "pointer",
    fontWeight: "600",
  },
};

export default Login;