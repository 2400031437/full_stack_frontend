import React from "react";
import { useApp } from "../context/AppContext";

const BuildingIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <path d="M9 9h2M13 9h2M9 13h2M13 13h2M9 17h2M13 17h2"/>
  </svg>
);

export default function Sidebar({ currentPage, onNavigate, isAdmin }) {
  const { currentUser, logout } = useApp();

  const userLinks = [
    { id: "dashboard", label: "Dashboard", icon: "⊞" },
    { id: "search", label: "Search City Details", icon: "🔍" },
    { id: "report", label: "Report Issue", icon: "⚠" },
    { id: "amenities", label: "View Amenities", icon: "📍" },
  ];

  const adminLinks = [
    { id: "dashboard", label: "Dashboard", icon: "⊞" },
    { id: "manage", label: "Manage City Information", icon: "📄" },
    { id: "services", label: "Public Services", icon: "🏛" },
    { id: "infrastructure", label: "Infrastructure", icon: "🔧" },
  ];

  const links = isAdmin ? adminLinks : userLinks;

  return (
    <div style={styles.sidebar}>
      <div style={styles.logo}>
        <div style={styles.logoIcon}>
          <BuildingIcon />
        </div>
        <div>
          <div style={styles.logoTitle}>Smart City Application</div>
          <div style={styles.logoSub}>Managing cities for a better tomorrow</div>
        </div>
      </div>

      <nav style={styles.nav}>
        {links.map((link) => (
          <button
            key={link.id}
            style={{
              ...styles.navItem,
              ...(currentPage === link.id ? styles.navItemActive : {}),
            }}
            onClick={() => onNavigate(link.id)}
          >
            <span style={styles.navIcon}>{link.icon}</span>
            {link.label}
          </button>
        ))}
      </nav>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "240px",
    minHeight: "100vh",
    background: "white",
    borderRight: "1px solid #e5e7eb",
    display: "flex",
    flexDirection: "column",
    fontFamily: "'Segoe UI', sans-serif",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "20px 16px",
    background: "linear-gradient(135deg, #1d4ed8, #16a34a)",
    color: "white",
  },
  logoIcon: {
    background: "rgba(255,255,255,0.2)",
    borderRadius: "8px",
    padding: "6px",
    display: "flex",
  },
  logoTitle: { fontSize: "13px", fontWeight: "700", lineHeight: 1.3 },
  logoSub: { fontSize: "10px", opacity: 0.8, lineHeight: 1.3 },
  nav: { display: "flex", flexDirection: "column", padding: "12px 8px", flex: 1 },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 12px",
    borderRadius: "8px",
    border: "none",
    background: "transparent",
    cursor: "pointer",
    textAlign: "left",
    fontSize: "14px",
    color: "#374151",
    fontWeight: "500",
    marginBottom: "2px",
    transition: "all 0.15s",
  },
  navItemActive: {
    background: "linear-gradient(135deg, #2563EB, #16a34a)",
    color: "white",
  },
  navIcon: { fontSize: "16px", width: "20px", textAlign: "center" },
};
