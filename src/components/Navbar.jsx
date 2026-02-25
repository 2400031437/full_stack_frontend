import React from "react";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { currentUser, logout } = useApp();

  return (
    <div style={styles.navbar}>
      <div />
      <div style={styles.right}>
        <div style={styles.userInfo}>
          <div style={styles.userName}>{currentUser?.name}</div>
          <div style={styles.userRole}>{currentUser?.role === "admin" ? "Admin Account" : "User Account"}</div>
        </div>
        <button style={styles.logoutBtn} onClick={logout}>
          → Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    height: "56px",
    background: "linear-gradient(135deg, #1d4ed8, #16a34a)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
    color: "white",
    fontFamily: "'Segoe UI', sans-serif",
  },
  right: { display: "flex", alignItems: "center", gap: "16px" },
  userInfo: { textAlign: "right" },
  userName: { fontSize: "14px", fontWeight: "700" },
  userRole: { fontSize: "11px", opacity: 0.8 },
  logoutBtn: {
    background: "rgba(255,255,255,0.2)",
    border: "none",
    color: "white",
    padding: "6px 16px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "600",
  },
};
