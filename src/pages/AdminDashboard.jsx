import React from "react";
import { useApp } from "../context/AppContext";

export default function AdminDashboard() {
  const { currentUser, publicServices, infrastructure, amenities, issues, feedback } = useApp();

  const pendingIssues = issues.filter((i) => i.status === "pending").length;
  const inProgressIssues = issues.filter((i) => i.status === "in-progress").length;
  const resolvedIssues = issues.filter((i) => i.status === "resolved").length;
  const operationalServices = publicServices.filter((s) => s.status === "operational").length;
  const opRate = publicServices.length ? Math.round((operationalServices / publicServices.length) * 100) : 0;

  const conditionCounts = infrastructure.reduce((acc, i) => {
    acc[i.condition] = (acc[i.condition] || 0) + 1;
    return acc;
  }, {});

  const recentIssues = [...issues].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);
  const recentInfra = infrastructure.slice(0, 3);

  const getStatusColor = (status) => {
    if (status === "pending") return "#f97316";
    if (status === "in-progress") return "#2563EB";
    return "#16a34a";
  };

  const getConditionColor = (c) => {
    if (c === "excellent") return "#16a34a";
    if (c === "good") return "#374151";
    if (c === "fair") return "#f59e0b";
    return "#dc2626";
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Admin Dashboard</h1>
      <p style={styles.subtitle}>Welcome back, {currentUser?.name}! Here's what's happening in the city today.</p>

      <div style={styles.statsGrid}>
        <div style={{ ...styles.statCard, borderLeft: "4px solid #2563EB" }}>
          <div style={styles.statHeader}>
            <span style={styles.statTitle}>City Information Overview</span>
            <span style={{ fontSize: "24px" }}>📄</span>
          </div>
          <div style={styles.statNum}>{publicServices.length + infrastructure.length + amenities.length}</div>
          <div style={styles.statDesc}>Total entries in system</div>
          <div style={styles.statTags}>
            <span style={styles.tag}>{publicServices.length} Services</span>
            <span style={styles.tag}>{infrastructure.length} Infrastructure</span>
          </div>
        </div>

        <div style={{ ...styles.statCard, borderLeft: "4px solid #16a34a" }}>
          <div style={styles.statHeader}>
            <span style={styles.statTitle}>Public Services Status</span>
            <span style={{ fontSize: "24px" }}>🏛</span>
          </div>
          <div style={styles.statNum}>{operationalServices}</div>
          <div style={styles.statDesc}>Services operational</div>
          <div style={styles.progressLabel}>Operational Rate <strong>{opRate}%</strong></div>
          <div style={styles.progressBar}>
            <div style={{ ...styles.progressFill, width: `${opRate}%` }} />
          </div>
        </div>

        <div style={{ ...styles.statCard, borderLeft: "4px solid #7c3aed" }}>
          <div style={styles.statHeader}>
            <span style={styles.statTitle}>Infrastructure Monitoring</span>
            <span style={{ fontSize: "24px" }}>🔧</span>
          </div>
          <div style={styles.statNum}>{infrastructure.length}</div>
          <div style={styles.statDesc}>Assets monitored</div>
          <div style={styles.conditionRow}>
            {Object.entries(conditionCounts).map(([k, v]) => (
              <span key={k} style={{ fontSize: "12px", color: getConditionColor(k) }}>
                ● {k.charAt(0).toUpperCase() + k.slice(1)}: {v}
              </span>
            ))}
          </div>
        </div>

        <div style={{ ...styles.statCard, borderLeft: "4px solid #f97316" }}>
          <div style={styles.statHeader}>
            <span style={styles.statTitle}>Reported Issues</span>
            <span style={{ fontSize: "24px" }}>⚠</span>
          </div>
          <div style={{ ...styles.statNum, color: "#f97316" }}>{pendingIssues}</div>
          <div style={styles.statDesc}>Pending resolution</div>
          <div style={styles.issueStats}>
            <div>In Progress: <strong style={{ color: "#2563EB" }}>{inProgressIssues}</strong></div>
            <div>Resolved: <strong style={{ color: "#16a34a" }}>{resolvedIssues}</strong></div>
          </div>
        </div>
      </div>

      <div style={styles.bottomGrid}>
        <div style={styles.bottomCard}>
          <h3 style={styles.sectionTitle}>⚠ Recent Issues</h3>
          <p style={styles.sectionDesc}>Latest reported problems from citizens</p>
          {recentIssues.map((issue) => (
            <div key={issue.id} style={styles.issueItem}>
              <div style={{ ...styles.issueIcon, background: getStatusColor(issue.status) + "20" }}>🔧</div>
              <div style={styles.issueInfo}>
                <div style={styles.issueName}>
                  {issue.title}{" "}
                  <span style={{ ...styles.badge, background: getStatusColor(issue.status) + "20", color: getStatusColor(issue.status) }}>
                    {issue.status}
                  </span>
                </div>
                <div style={styles.issueLocation}>{issue.location}</div>
                <div style={styles.issueDate}>{issue.date}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.bottomCard}>
          <h3 style={styles.sectionTitle}>🔧 Infrastructure Status</h3>
          <p style={styles.sectionDesc}>Recent infrastructure inspections</p>
          {recentInfra.map((item) => (
            <div key={item.id} style={styles.infraItem}>
              <div style={{ ...styles.issueIcon, background: "#f5f3ff" }}>🔧</div>
              <div style={styles.infraInfo}>
                <div style={styles.infraName}>
                  {item.name}{" "}
                  <span style={{ ...styles.badge, background: getConditionColor(item.condition) + "20", color: getConditionColor(item.condition) }}>
                    {item.condition}
                  </span>
                </div>
                <div style={styles.infraMeta}>{item.type} - {item.location}</div>
                <div style={styles.infraMeta}>Inspected: {item.lastInspected}</div>
              </div>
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
  statHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" },
  statTitle: { fontSize: "13px", color: "#666", fontWeight: "600" },
  statNum: { fontSize: "36px", fontWeight: "800", margin: "4px 0" },
  statDesc: { fontSize: "12px", color: "#888", marginBottom: "10px" },
  statTags: { display: "flex", gap: "6px", flexWrap: "wrap" },
  tag: { background: "#f3f4f6", padding: "3px 8px", borderRadius: "4px", fontSize: "11px", color: "#555" },
  progressLabel: { fontSize: "12px", color: "#555", marginBottom: "6px" },
  progressBar: { background: "#f3f4f6", borderRadius: "4px", height: "8px" },
  progressFill: { background: "#16a34a", borderRadius: "4px", height: "8px", transition: "width 0.3s" },
  conditionRow: { display: "flex", flexDirection: "column", gap: "4px", fontSize: "12px" },
  issueStats: { display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" },
  bottomGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" },
  bottomCard: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  sectionTitle: { fontWeight: "700", fontSize: "15px", margin: "0 0 4px 0" },
  sectionDesc: { color: "#666", fontSize: "13px", margin: "0 0 16px 0" },
  issueItem: { display: "flex", gap: "12px", marginBottom: "14px" },
  issueIcon: { borderRadius: "8px", padding: "8px", fontSize: "16px", height: "fit-content" },
  issueInfo: { flex: 1 },
  issueName: { fontWeight: "600", fontSize: "13px", marginBottom: "4px" },
  issueLocation: { fontSize: "12px", color: "#888" },
  issueDate: { fontSize: "12px", color: "#aaa" },
  badge: { padding: "2px 8px", borderRadius: "4px", fontSize: "11px", fontWeight: "600" },
  infraItem: { display: "flex", gap: "12px", marginBottom: "14px" },
  infraInfo: { flex: 1 },
  infraName: { fontWeight: "600", fontSize: "13px", marginBottom: "4px" },
  infraMeta: { fontSize: "12px", color: "#888" },
};
