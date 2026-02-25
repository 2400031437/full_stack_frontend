import React from "react";
import { useApp } from "../context/AppContext";

export default function ManageCityInfo() {
  const { publicServices, infrastructure, amenities, feedback, issues } = useApp();

  const avgRating = amenities.length
    ? (amenities.reduce((a, b) => a + b.rating, 0) / amenities.length).toFixed(1)
    : "0.0";

  const pendingIssues = issues.filter((i) => i.status === "pending").length;

  const getConditionColor = (c) => {
    if (c === "excellent") return "#16a34a";
    if (c === "good") return "#374151";
    if (c === "fair") return "#f59e0b";
    return "#dc2626";
  };

  const getStatusColor = (s) => {
    if (s === "operational") return "#1a1a1a";
    if (s === "maintenance") return "#555";
    return "#555";
  };

  const categoryDist = publicServices.reduce((acc, s) => {
    acc[s.category] = (acc[s.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Manage City Information</h1>
      <p style={styles.subtitle}>Overview of all city data, services, and infrastructure</p>

      <div style={styles.statsGrid}>
        {[
          { label: "Total Public Services", value: publicServices.length, sub: `${publicServices.filter(s => s.status === "operational").length} operational`, color: "#2563EB", icon: "🏛" },
          { label: "Infrastructure Assets", value: infrastructure.length, sub: "Monitored locations", color: "#7c3aed", icon: "🔧" },
          { label: "City Amenities", value: amenities.length, sub: `${avgRating} avg rating`, color: "#16a34a", icon: "📍" },
          { label: "Community Feedback", value: feedback.length, sub: `${pendingIssues} pending issues`, color: "#f97316", icon: "👥" },
        ].map((s, i) => (
          <div key={i} style={{ ...styles.statCard, borderLeft: `4px solid ${s.color}` }}>
            <div style={styles.statHeader}>
              <span style={styles.statTitle}>{s.label}</span>
              <span style={{ fontSize: "22px" }}>{s.icon}</span>
            </div>
            <div style={styles.statNum}>{s.value}</div>
            <div style={styles.statSub}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div style={styles.gridTwo}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🏛 Public Services Overview</h3>
          {publicServices.map((s) => (
            <div key={s.id} style={styles.listItem}>
              <div>
                <div style={styles.itemName}>{s.name}</div>
                <div style={styles.itemSub}>{s.category}</div>
              </div>
              <span style={{ background: s.status === "operational" ? "#1a1a1a" : "#f3f4f6", color: s.status === "operational" ? "white" : "#374151", padding: "4px 10px", borderRadius: "6px", fontSize: "12px", fontWeight: "600" }}>
                {s.status}
              </span>
            </div>
          ))}
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🔧 Infrastructure Overview</h3>
          {infrastructure.map((i) => (
            <div key={i.id} style={styles.listItem}>
              <div>
                <div style={styles.itemName}>{i.name}</div>
                <div style={styles.itemSub}>{i.type}</div>
              </div>
              <span style={{ color: getConditionColor(i.condition), fontSize: "13px", fontWeight: "600" }}>
                {i.condition}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.gridTwo}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>📍 City Amenities</h3>
          {amenities.map((a) => (
            <div key={a.id} style={styles.listItem}>
              <div>
                <div style={styles.itemName}>{a.name}</div>
                <div style={styles.itemSub}>{a.category}</div>
              </div>
              <span style={{ color: "#f59e0b", fontWeight: "700", fontSize: "14px" }}>📈 {a.rating}</span>
            </div>
          ))}
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>👥 Recent Community Feedback</h3>
          {feedback.slice(-3).reverse().map((fb) => (
            <div key={fb.id} style={styles.fbItem}>
              <div style={styles.itemName}>{fb.amenityName}</div>
              <div style={styles.stars}>{"★".repeat(fb.rating)}{"☆".repeat(5 - fb.rating)}</div>
              <div style={styles.fbComment}>{fb.comment}</div>
              <div style={styles.fbDate}>📅 {fb.date}</div>
              <span style={styles.fbScore}>{fb.rating}/5</span>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Service Categories Distribution</h3>
        <div style={styles.catGrid}>
          {Object.entries(categoryDist).map(([cat, count]) => (
            <div key={cat} style={styles.catCard}>
              <div style={styles.catLabel}>{cat}</div>
              <div style={styles.catNum}>{count}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "24px", fontFamily: "'Segoe UI', sans-serif" },
  title: { fontSize: "28px", fontWeight: "800", margin: "0 0 4px 0" },
  subtitle: { color: "#666", margin: "0 0 24px 0", fontSize: "14px" },
  statsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "16px", marginBottom: "24px" },
  statCard: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  statHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" },
  statTitle: { fontSize: "12px", color: "#666", fontWeight: "600" },
  statNum: { fontSize: "32px", fontWeight: "800", margin: "4px 0" },
  statSub: { fontSize: "12px", color: "#888" },
  gridTwo: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" },
  card: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: "16px" },
  cardTitle: { fontWeight: "700", fontSize: "15px", margin: "0 0 16px 0" },
  listItem: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f3f4f6" },
  itemName: { fontWeight: "600", fontSize: "14px" },
  itemSub: { fontSize: "12px", color: "#888" },
  fbItem: { position: "relative", paddingBottom: "12px", marginBottom: "12px", borderBottom: "1px solid #f3f4f6" },
  stars: { color: "#f59e0b", fontSize: "14px", margin: "4px 0" },
  fbComment: { fontSize: "13px", color: "#555" },
  fbDate: { fontSize: "12px", color: "#aaa" },
  fbScore: { position: "absolute", top: 0, right: 0, background: "#f3f4f6", padding: "2px 8px", borderRadius: "6px", fontSize: "12px", fontWeight: "700" },
  catGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" },
  catCard: { background: "#f9fafb", borderRadius: "8px", padding: "16px" },
  catLabel: { fontSize: "13px", color: "#555", marginBottom: "4px" },
  catNum: { fontSize: "28px", fontWeight: "800" },
};
