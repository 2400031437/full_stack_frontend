import React from "react";
import { useApp } from "../context/AppContext";

export default function UserDashboard({ onNavigate }) {
  const { currentUser, publicServices, amenities, infrastructure, issues } = useApp();

  const pendingIssues = issues.filter((i) => i.status === "pending").length;
  const inProgressIssues = issues.filter((i) => i.status === "in-progress").length;
  const resolvedIssues = issues.filter((i) => i.status === "resolved").length;

  return (
    <div style={styles.container}>
      <div style={styles.welcome}>
        <h1 style={styles.welcomeTitle}>Welcome, {currentUser?.name}!</h1>
        <p style={styles.welcomeSubtitle}>Access city information, report issues, and help make our city better.</p>
      </div>

      <div style={styles.cards}>
        <div style={{ ...styles.card, borderTop: "4px solid #2563EB" }} onClick={() => onNavigate("search")}>
          <div style={styles.cardHeader}>
            <div style={{ ...styles.cardIconWrap, background: "#eff6ff" }}>🔍</div>
            <div>
              <div style={styles.cardTitle}>Search City Details</div>
              <div style={styles.cardDesc}>Browse public services and amenities</div>
            </div>
          </div>
          <ul style={styles.cardList}>
            <li>• {publicServices.length} public services available</li>
            <li>• {amenities.length} amenities to explore</li>
            <li>• {infrastructure.length} infrastructure details</li>
          </ul>
        </div>

        <div style={{ ...styles.card, borderTop: "4px solid #f97316" }} onClick={() => onNavigate("report")}>
          <div style={styles.cardHeader}>
            <div style={{ ...styles.cardIconWrap, background: "#fff7ed" }}>⚠</div>
            <div>
              <div style={styles.cardTitle}>Report Issue</div>
              <div style={styles.cardDesc}>Help improve city services</div>
            </div>
          </div>
          <ul style={styles.cardList}>
            <li>• Report infrastructure problems</li>
            <li>• Track your reports</li>
            <li>• {pendingIssues + inProgressIssues} pending issues</li>
          </ul>
        </div>

        <div style={{ ...styles.card, borderTop: "4px solid #16a34a" }} onClick={() => onNavigate("amenities")}>
          <div style={styles.cardHeader}>
            <div style={{ ...styles.cardIconWrap, background: "#f0fdf4" }}>📍</div>
            <div>
              <div style={styles.cardTitle}>View Amenities</div>
              <div style={styles.cardDesc}>Explore city facilities</div>
            </div>
          </div>
          <ul style={styles.cardList}>
            <li>• Discover nearby amenities</li>
            <li>• Share your feedback</li>
            <li>• Average rating: {(amenities.reduce((a, b) => a + b.rating, 0) / amenities.length).toFixed(1)}/5</li>
          </ul>
        </div>
      </div>

      <div style={styles.statsRow}>
        <div style={styles.statsCard}>
          <h3 style={styles.statsTitle}>📈 City Statistics</h3>
          <p style={styles.statsDesc}>Current city services overview</p>
          <div style={styles.statsList}>
            <div style={styles.statItem}>
              <span>🏛 Public Services</span>
              <span style={{ ...styles.statNum, color: "#2563EB" }}>{publicServices.length}</span>
            </div>
            <div style={styles.statItem}>
              <span>📍 Amenities</span>
              <span style={{ ...styles.statNum, color: "#16a34a" }}>{amenities.length}</span>
            </div>
            <div style={styles.statItem}>
              <span>🔧 Infrastructure</span>
              <span style={{ ...styles.statNum, color: "#7c3aed" }}>{infrastructure.length}</span>
            </div>
          </div>
        </div>

        <div style={styles.statsCard}>
          <h3 style={styles.statsTitle}>👥 Community Impact</h3>
          <p style={styles.statsDesc}>Issue resolution tracking</p>
          <div style={styles.statsList}>
            <div style={styles.statItem}>
              <span>⏰ Pending Issues</span>
              <span style={{ ...styles.statNum, color: "#f97316" }}>{pendingIssues}</span>
            </div>
            <div style={styles.statItem}>
              <span>🔑 In Progress</span>
              <span style={{ ...styles.statNum, color: "#2563EB" }}>{inProgressIssues}</span>
            </div>
            <div style={styles.statItem}>
              <span>✅ Resolved</span>
              <span style={{ ...styles.statNum, color: "#16a34a" }}>{resolvedIssues}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "24px", fontFamily: "'Segoe UI', sans-serif" },
  welcome: {
    background: "linear-gradient(135deg, #2563EB, #16a34a)",
    borderRadius: "12px",
    padding: "32px",
    color: "white",
    marginBottom: "24px",
  },
  welcomeTitle: { fontSize: "28px", fontWeight: "800", margin: "0 0 8px 0" },
  welcomeSubtitle: { margin: 0, opacity: 0.9 },
  cards: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginBottom: "24px" },
  card: {
    background: "white",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    cursor: "pointer",
    transition: "transform 0.15s",
  },
  cardHeader: { display: "flex", alignItems: "flex-start", gap: "12px", marginBottom: "12px" },
  cardIconWrap: { borderRadius: "8px", padding: "10px", fontSize: "20px" },
  cardTitle: { fontWeight: "700", fontSize: "15px", marginBottom: "4px" },
  cardDesc: { fontSize: "13px", color: "#666" },
  cardList: { listStyle: "none", margin: 0, padding: 0, fontSize: "13px", color: "#555" },
  statsRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" },
  statsCard: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  statsTitle: { fontWeight: "700", margin: "0 0 4px 0", fontSize: "15px" },
  statsDesc: { color: "#666", fontSize: "13px", margin: "0 0 16px 0" },
  statsList: { display: "flex", flexDirection: "column", gap: "10px" },
  statItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#f9fafb",
    padding: "10px 14px",
    borderRadius: "8px",
    fontSize: "14px",
  },
  statNum: { fontWeight: "800", fontSize: "18px" },
};
