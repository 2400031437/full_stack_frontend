import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function RegisterPage({ onNavigateLogin }) {
  const { register } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("Please fill all fields");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    register(name, email, password);
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftPanel}>
        <div style={styles.logoCard}>
          <div style={styles.logoIcon}>
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <rect x="10" y="20" width="60" height="50" rx="4" stroke="#16a34a" strokeWidth="4" fill="none"/>
              <rect x="20" y="30" width="40" height="8" rx="2" fill="#16a34a"/>
              <rect x="20" y="44" width="40" height="8" rx="2" fill="#16a34a"/>
              <rect x="30" y="58" width="20" height="12" rx="2" fill="#16a34a"/>
              <circle cx="40" cy="12" r="8" fill="#16a34a"/>
            </svg>
          </div>
        </div>
        <h1 style={styles.appTitle}>Join Smart City</h1>
        <p style={styles.appSubtitle}>Be part of building a smarter future</p>
      </div>

      <div style={styles.rightPanel}>
        <div style={styles.formCard}>
          <h2 style={styles.formTitle}>Create Account</h2>
          <p style={styles.formSubtitle}>Register to access Smart City services</p>

          {error && <div style={styles.error}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div style={styles.field}>
              <label style={styles.label}>Full Name</label>
              <div style={styles.inputWrapper}>
                <span style={styles.inputIcon}>👤</span>
                <input style={styles.input} type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Email Address</label>
              <div style={styles.inputWrapper}>
                <span style={styles.inputIcon}>✉</span>
                <input style={styles.input} type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Password</label>
              <div style={styles.inputWrapper}>
                <span style={styles.inputIcon}>🔒</span>
                <input style={styles.input} type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Confirm Password</label>
              <div style={styles.inputWrapper}>
                <span style={styles.inputIcon}>🔒</span>
                <input style={styles.input} type="password" placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
              </div>
            </div>

            <div style={styles.infoBox}>
              <span>ℹ</span> New users will be registered with User role by default
            </div>

            <button type="submit" style={styles.submitBtn}>Create Account</button>
          </form>

          <p style={styles.loginLink}>
            Already have an account?{" "}
            <span style={styles.link} onClick={onNavigateLogin}>Sign in here</span>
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
    background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #f0fdf4 100%)",
    alignItems: "center",
    justifyContent: "center",
    gap: "60px",
    padding: "40px",
    fontFamily: "'Segoe UI', sans-serif",
  },
  leftPanel: { display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" },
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
  formSubtitle: { color: "#666", textAlign: "center", margin: "0 0 28px 0", fontSize: "14px" },
  error: { background: "#fee2e2", color: "#dc2626", padding: "12px", borderRadius: "8px", marginBottom: "16px", fontSize: "14px" },
  field: { marginBottom: "18px" },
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
  infoBox: {
    background: "#f0fdf4",
    border: "1px solid #bbf7d0",
    borderRadius: "10px",
    padding: "12px 16px",
    fontSize: "13px",
    color: "#16a34a",
    marginBottom: "20px",
    display: "flex",
    gap: "8px",
    alignItems: "center",
  },
  submitBtn: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #16a34a, #2563EB)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    marginBottom: "20px",
  },
  loginLink: { textAlign: "center", fontSize: "14px", color: "#666" },
  link: { color: "#16a34a", fontWeight: "600", cursor: "pointer" },
};
