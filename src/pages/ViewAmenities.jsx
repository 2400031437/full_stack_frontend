import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function ViewAmenities() {
  const { amenities, feedback, addFeedback } = useApp();
  const [form, setForm] = useState({ amenityId: "", rating: 5, comment: "", name: "" });
  const [success, setSuccess] = useState(false);

  const selectedAmenity = amenities.find((a) => a.id === parseInt(form.amenityId));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.amenityId || !form.comment) {
      alert("Please select an amenity and write feedback");
      return;
    }
    addFeedback({
      amenityId: parseInt(form.amenityId),
      amenityName: selectedAmenity?.name || "",
      rating: form.rating,
      comment: form.comment,
      name: form.name || "Anonymous",
    });
    setSuccess(true);
    setForm({ amenityId: "", rating: 5, comment: "", name: "" });
    setTimeout(() => setSuccess(false), 3000);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} style={{ color: i < rating ? "#f59e0b" : "#d1d5db", fontSize: "18px" }}>★</span>
    ));
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Give Feedback</h1>
      <p style={styles.subtitle}>Share your experience with city amenities</p>

      <div style={styles.layout}>
        <div>
          <div style={styles.formCard}>
            <h3 style={styles.formTitle}>Feedback Form</h3>
            <p style={styles.formDesc}>Help us improve by sharing your thoughts</p>

            {success && (
              <div style={styles.successMsg}>✅ Feedback submitted successfully! Thank you.</div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={styles.field}>
                <label style={styles.label}>Amenity / Location</label>
                <select
                  style={styles.select}
                  value={form.amenityId}
                  onChange={(e) => setForm({ ...form, amenityId: e.target.value })}
                >
                  <option value="">Select an amenity</option>
                  {amenities.map((a) => (
                    <option key={a.id} value={a.id}>{a.name}</option>
                  ))}
                </select>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Rating: {form.rating} / 5</label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={form.rating}
                  onChange={(e) => setForm({ ...form, rating: parseInt(e.target.value) })}
                  style={{ width: "100%", accentColor: "#374151" }}
                />
                <div style={styles.starsRow}>{renderStars(form.rating)}</div>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Your Feedback</label>
                <textarea
                  style={styles.textarea}
                  placeholder="Share your experience, suggestions, or concerns..."
                  value={form.comment}
                  onChange={(e) => setForm({ ...form, comment: e.target.value })}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Your Name</label>
                <input
                  style={styles.input}
                  type="text"
                  placeholder="Your name (optional)"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <button type="submit" style={styles.submitBtn}>Submit Feedback</button>
            </form>
          </div>

          <div style={styles.allFeedback}>
            <h3 style={styles.feedTitle}>All Feedback</h3>
            <p style={styles.feedDesc}>Community feedback on city amenities</p>
            {feedback.map((fb) => (
              <div key={fb.id} style={styles.fbCard}>
                <div style={styles.fbHeader}>
                  <span style={styles.fbIcon}>💬</span>
                  <div style={styles.fbMeta}>
                    <div style={styles.fbAmenity}>{fb.amenityName}</div>
                    <div style={styles.fbStars}>{renderStars(fb.rating)}</div>
                  </div>
                  <span style={styles.fbRating}>{fb.rating}/5</span>
                </div>
                <p style={styles.fbComment}>{fb.comment}</p>
                <div style={styles.fbFooter}>
                  <span>📅 Submitted: {fb.date}</span>
                  <span>👤 {fb.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.sidebar}>
          <div style={styles.recentCard}>
            <h3 style={styles.recentTitle}>Recent Feedback</h3>
            <p style={styles.recentDesc}>What others are saying</p>
            {feedback.slice(-3).reverse().map((fb) => (
              <div key={fb.id} style={styles.recentItem}>
                <div style={styles.recentName}>💬 {fb.amenityName}</div>
                <div style={styles.recentStars}>{renderStars(fb.rating)}</div>
                <div style={styles.recentComment}>{fb.comment}</div>
              </div>
            ))}
          </div>

          <div style={styles.guideCard}>
            <h3 style={styles.guideTitle}>Feedback Guidelines</h3>
            <ul style={styles.guideList}>
              <li>Be honest and constructive</li>
              <li>Share specific details</li>
              <li>Suggest improvements</li>
              <li>Be respectful to others</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "24px", fontFamily: "'Segoe UI', sans-serif" },
  title: { fontSize: "28px", fontWeight: "800", margin: "0 0 4px 0" },
  subtitle: { color: "#666", margin: "0 0 24px 0", fontSize: "14px" },
  layout: { display: "grid", gridTemplateColumns: "1fr 280px", gap: "24px" },
  formCard: { background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: "24px" },
  formTitle: { fontWeight: "700", fontSize: "16px", margin: "0 0 4px 0" },
  formDesc: { color: "#666", fontSize: "13px", margin: "0 0 20px 0" },
  successMsg: { background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#16a34a", padding: "12px", borderRadius: "8px", marginBottom: "16px", fontSize: "14px" },
  field: { marginBottom: "16px" },
  label: { display: "block", fontWeight: "600", marginBottom: "8px", fontSize: "14px" },
  select: { width: "100%", padding: "11px 12px", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "14px", background: "white", outline: "none" },
  input: { width: "100%", padding: "11px 12px", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "14px", outline: "none", boxSizing: "border-box" },
  textarea: { width: "100%", padding: "11px 12px", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "14px", outline: "none", minHeight: "90px", resize: "vertical", boxSizing: "border-box", fontFamily: "inherit" },
  starsRow: { display: "flex", gap: "4px", marginTop: "8px" },
  submitBtn: { width: "100%", padding: "14px", background: "#1a1a1a", color: "white", border: "none", borderRadius: "8px", fontSize: "15px", fontWeight: "700", cursor: "pointer" },
  allFeedback: { background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  feedTitle: { fontWeight: "700", fontSize: "16px", margin: "0 0 4px 0" },
  feedDesc: { color: "#666", fontSize: "13px", margin: "0 0 16px 0" },
  fbCard: { borderBottom: "1px solid #f3f4f6", paddingBottom: "16px", marginBottom: "16px" },
  fbHeader: { display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "8px" },
  fbIcon: { fontSize: "20px" },
  fbMeta: { flex: 1 },
  fbAmenity: { fontWeight: "700", fontSize: "14px", marginBottom: "4px" },
  fbStars: { display: "flex" },
  fbRating: { background: "#f3f4f6", padding: "2px 8px", borderRadius: "6px", fontSize: "12px", fontWeight: "700" },
  fbComment: { fontSize: "13px", color: "#555", margin: "0 0 8px 0" },
  fbFooter: { display: "flex", gap: "16px", fontSize: "12px", color: "#888" },
  sidebar: { display: "flex", flexDirection: "column", gap: "16px" },
  recentCard: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  recentTitle: { fontWeight: "700", fontSize: "14px", margin: "0 0 4px 0" },
  recentDesc: { color: "#666", fontSize: "12px", margin: "0 0 12px 0" },
  recentItem: { borderBottom: "1px solid #f3f4f6", paddingBottom: "12px", marginBottom: "12px" },
  recentName: { fontWeight: "600", fontSize: "13px", marginBottom: "4px" },
  recentStars: { display: "flex", marginBottom: "4px" },
  recentComment: { fontSize: "12px", color: "#666" },
  guideCard: { background: "#f0fdf4", borderRadius: "12px", padding: "20px" },
  guideTitle: { fontWeight: "700", fontSize: "14px", color: "#16a34a", margin: "0 0 12px 0" },
  guideList: { margin: 0, paddingLeft: "16px", fontSize: "13px", color: "#16a34a", lineHeight: "1.8" },
};
