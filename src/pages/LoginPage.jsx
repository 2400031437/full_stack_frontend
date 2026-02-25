import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function LoginPage({ onNavigateRegister }) {
  const { login } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }
    const success = login(email, password, role);
    if (!success) setError("Invalid credentials");
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftPanel}>
        <div style={styles.logoCard}>
          <div style={styles.logoIcon}>
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <rect x="10" y="20" width="60" height="50" rx="4" stroke="#2563EB" strokeWidth="4" fill="none"/>
              <rect x="20" y="30" width="40" height="8" rx="2" fill="#2563EB"/>
              <rect x="20" y="44" width="40" height="8" rx="2" fill="#2563EB"/>
              <rect x="30" y="58" width="20" height="12" rx="2" fill="#2563EB"/>
              <circle cx="40" cy="12" r="8" fill="#2563EB"/>
            </svg>
          </div>
        </div>
        <h1 style={styles.appTitle}>Smart City Application</h1>
        <p style={styles.appSubtitle}>Managing cities for a better tomorrow</p>
      </div>

      <div style={styles.rightPanel}>
        <div style={styles.formCard}>
          <h2 style={styles.formTitle}>Welcome Back</h2>
          <p style={styles.formSubtitle}>Sign in to access your Smart City dashboard</p>

          {error && <div style={styles.error}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div style={styles.field}>
              <label style={styles.label}>Email Address</label>
              <div style={styles.inputWrapper}>
                <span style={styles.inputIcon}>✉</span>
                <input
                  style={styles.input}
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Password</label>
              <div style={styles.inputWrapper}>
                <span style={styles.inputIcon}>🔒</span>
                <input
                  style={styles.input}
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Login As</label>
              <select style={styles.select} value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div style={styles.demoBox}>
              <span style={styles.demoIcon}>ℹ</span>
              <div>
                <strong>Demo Credentials:</strong>
                <br />
                Use any email and password to login
              </div>
            </div>

            <button type="submit" style={styles.submitBtn}>Sign In</button>
          </form>

          <p style={styles.registerLink}>
            Don't have an account?{" "}
            <span style={styles.link} onClick={onNavigateRegister}>Register here</span>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #e8f4fd 0%, #f0faf5 50%, #f8f8ff 100%)",
    alignItems: "center",
    justifyContent: "center",
    gap: "60px",
    padding: "40px",
    fontFamily: "'Segoe UI', sans-serif",
  },
  leftPanel: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "16px",
  },
  logoCard: {
    background: "white",
    borderRadius: "20px",
    padding: "40px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    marginBottom: "8px",
  },
  logoIcon: { display: "flex", justifyContent: "center", alignItems: "center" },
  appTitle: { fontSize: "28px", fontWeight: "800", color: "#1a1a2e", margin: 0 },
  appSubtitle: { fontSize: "14px", color: "#666", margin: 0 },
  rightPanel: { display: "flex", alignItems: "center" },
  formCard: {
    background: "white",
    borderRadius: "20px",
    padding: "48px",
    width: "440px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
  },
  formTitle: { fontSize: "28px", fontWeight: "800", margin: "0 0 8px 0", textAlign: "center" },
  formSubtitle: { color: "#666", textAlign: "center", margin: "0 0 32px 0", fontSize: "14px" },
  error: { background: "#fee2e2", color: "#dc2626", padding: "12px", borderRadius: "8px", marginBottom: "16px", fontSize: "14px" },
  field: { marginBottom: "20px" },
  label: { display: "block", fontWeight: "600", marginBottom: "8px", fontSize: "14px" },
  inputWrapper: { position: "relative", display: "flex", alignItems: "center" },
  inputIcon: { position: "absolute", left: "12px", fontSize: "16px", color: "#999" },
  input: {
    width: "100%",
    padding: "12px 12px 12px 40px",
    border: "none",
    borderRadius: "10px",
    background: "#f3f4f6",
    fontSize: "14px",
    boxSizing: "border-box",
    outline: "none",
  },
  select: {
    width: "100%",
    padding: "12px",
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    fontSize: "14px",
    background: "white",
    outline: "none",
    cursor: "pointer",
  },
  demoBox: {
    display: "flex",
    alignItems: "flex-start",
    gap: "10px",
    background: "#eff6ff",
    border: "1px solid #bfdbfe",
    borderRadius: "10px",
    padding: "14px",
    marginBottom: "24px",
    fontSize: "13px",
    color: "#1d4ed8",
  },
  demoIcon: { fontSize: "16px", marginTop: "2px" },
  submitBtn: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #2563EB, #16a34a)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    marginBottom: "20px",
  },
  registerLink: { textAlign: "center", fontSize: "14px", color: "#666" },
  link: { color: "#2563EB", fontWeight: "600", cursor: "pointer" },
};
