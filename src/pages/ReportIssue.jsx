import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function ReportIssue() {
  const { addIssue, issues } = useApp();
  const [form, setForm] = useState({ type: "", title: "", location: "", description: "", reportedBy: "" });
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.type || !form.title || !form.location || !form.description) {
      alert("Please fill all required fields");
      return;
    }
    addIssue(form);
    setSuccess(true);
    setForm({ type: "", title: "", location: "", description: "", reportedBy: "" });
    setTimeout(() => setSuccess(false), 3000);
  };

  const getStatusColor = (status) => {
    if (status === "pending") return "#f97316";
    if (status === "in-progress") return "#2563EB";
    return "#16a34a";
  };

  const recentIssues = issues.slice(-5).reverse();

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Report Public Service Issue</h1>
      <p style={styles.subtitle}>Help us improve city services by reporting problems or concerns</p>

      <div style={styles.layout}>
        <div style={styles.formSection}>
          <div style={styles.formCard}>
            <h3 style={styles.formTitle}>⚠ Issue Report Form</h3>
            <p style={styles.formDesc}>Please provide detailed information about the issue</p>

            {success && (
              <div style={styles.successMsg}>✅ Issue reported successfully! Thank you for helping improve our city.</div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={styles.field}>
                <label style={styles.label}>Issue Type *</label>
                <select style={styles.select} name="type" value={form.type} onChange={handleChange}>
                  <option value="">Select issue type</option>
                  <option>Road</option>
                  <option>Utilities</option>
                  <option>Parks</option>
                  <option>Public Safety</option>
                  <option>Waste Management</option>
                  <option>Water Supply</option>
                  <option>Other</option>
                </select>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Issue Title *</label>
                <input
                  style={styles.input}
                  type="text"
                  name="title"
                  placeholder="Brief description of the issue"
                  value={form.title}
                  onChange={handleChange}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Location *</label>
                <div style={styles.inputWrap}>
                  <span style={styles.inputIcon}>📍</span>
                  <input
                    style={{ ...styles.input, paddingLeft: "36px" }}
                    type="text"
                    name="location"
                    placeholder="Enter exact location or address"
                    value={form.location}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Issue Description *</label>
                <textarea
                  style={styles.textarea}
                  name="description"
                  placeholder="Provide detailed information about the issue, including when it started and how it affects you..."
                  value={form.description}
                  onChange={handleChange}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Your Name (Optional)</label>
                <input
                  style={styles.input}
                  type="text"
                  name="reportedBy"
                  placeholder="Enter your name"
                  value={form.reportedBy}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" style={styles.submitBtn}>
                ✈ Submit Report
              </button>
            </form>
          </div>
        </div>

        <div style={styles.sidebar}>
          <div style={styles.guidelinesCard}>
            <h3 style={styles.guideTitle}>Reporting Guidelines</h3>
            <ul style={styles.guideList}>
              <li>Be specific about the exact location of the issue</li>
              <li>Provide clear and detailed description</li>
              <li>Include timing information if relevant</li>
              <li>Choose the most appropriate category</li>
              <li>Track your report status in the dashboard</li>
            </ul>
          </div>

          <div style={styles.recentCard}>
            <h3 style={styles.recentTitle}>Recent Reports</h3>
            <p style={styles.recentDesc}>Latest issues from the community</p>
            {recentIssues.map((issue) => (
              <div key={issue.id} style={styles.issueItem}>
                <span style={{ color: getStatusColor(issue.status), fontSize: "16px" }}>⚠</span>
                <div style={styles.issueInfo}>
                  <div style={styles.issueName}>{issue.title}</div>
                  <span style={{ ...styles.statusBadge, background: getStatusColor(issue.status) + "20", color: getStatusColor(issue.status) }}>
                    {issue.status}
                  </span>
                  <div style={styles.issueLocation}>{issue.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "24px", fontFamily: "'Segoe UI', sans-serif" },
  title: { fontSize: "24px", fontWeight: "800", margin: "0 0 4px 0" },
  subtitle: { color: "#666", margin: "0 0 24px 0", fontSize: "14px" },
  layout: { display: "grid", gridTemplateColumns: "1fr 320px", gap: "24px" },
  formSection: {},
  formCard: { background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  formTitle: { fontWeight: "700", fontSize: "16px", margin: "0 0 4px 0" },
  formDesc: { color: "#666", fontSize: "13px", margin: "0 0 20px 0" },
  successMsg: {
    background: "#f0fdf4",
    border: "1px solid #bbf7d0",
    color: "#16a34a",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "16px",
    fontSize: "14px",
  },
  field: { marginBottom: "16px" },
  label: { display: "block", fontWeight: "600", marginBottom: "6px", fontSize: "14px" },
  select: {
    width: "100%",
    padding: "11px 12px",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    fontSize: "14px",
    background: "white",
    outline: "none",
  },
  input: {
    width: "100%",
    padding: "11px 12px",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    background: "#f9fafb",
  },
  inputWrap: { position: "relative" },
  inputIcon: { position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", fontSize: "14px" },
  textarea: {
    width: "100%",
    padding: "11px 12px",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    fontSize: "14px",
    outline: "none",
    minHeight: "100px",
    resize: "vertical",
    boxSizing: "border-box",
    background: "#f9fafb",
    fontFamily: "inherit",
  },
  submitBtn: {
    width: "100%",
    padding: "14px",
    background: "#dc2626",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
  },
  sidebar: { display: "flex", flexDirection: "column", gap: "16px" },
  guidelinesCard: { background: "#eff6ff", borderRadius: "12px", padding: "20px" },
  guideTitle: { fontWeight: "700", fontSize: "14px", color: "#1d4ed8", margin: "0 0 12px 0" },
  guideList: { margin: 0, paddingLeft: "16px", fontSize: "13px", color: "#1d4ed8", lineHeight: "1.8" },
  recentCard: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  recentTitle: { fontWeight: "700", fontSize: "14px", margin: "0 0 4px 0" },
  recentDesc: { color: "#666", fontSize: "12px", margin: "0 0 16px 0" },
  issueItem: { display: "flex", gap: "10px", marginBottom: "12px", alignItems: "flex-start" },
  issueInfo: { flex: 1 },
  issueName: { fontWeight: "600", fontSize: "13px", marginBottom: "4px" },
  statusBadge: { padding: "2px 8px", borderRadius: "4px", fontSize: "11px", fontWeight: "600", display: "inline-block", marginBottom: "2px" },
  issueLocation: { fontSize: "12px", color: "#888" },
};
