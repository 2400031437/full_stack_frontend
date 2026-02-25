import React, { useState } from "react";
import { useApp } from "../context/AppContext";

function Modal({ title, onClose, children }) {
  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.modalHeader}>
          <h3 style={styles.modalTitle}>{title}</h3>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function InfrastructureAdmin() {
  const { infrastructure, addInfrastructure, updateInfrastructure, deleteInfrastructure } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", type: "", location: "", condition: "Good", lastInspected: "", details: "" });

  const resetForm = () => setForm({ name: "", type: "", location: "", condition: "Good", lastInspected: "", details: "" });

  const handleAdd = () => {
    if (!form.name) return alert("Infrastructure name required");
    addInfrastructure({ ...form, condition: form.condition.toLowerCase() });
    resetForm();
    setShowAdd(false);
  };

  const handleEdit = (item) => {
    setEditing(item);
    setForm({ ...item, condition: item.condition.charAt(0).toUpperCase() + item.condition.slice(1) });
  };

  const handleUpdate = () => {
    updateInfrastructure(editing.id, { ...form, condition: form.condition.toLowerCase() });
    setEditing(null);
    resetForm();
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this infrastructure?")) deleteInfrastructure(id);
  };

  const getConditionStyle = (c) => {
    const styles = {
      excellent: { background: "#1a1a1a", color: "white" },
      good: { background: "#f3f4f6", color: "#374151" },
      fair: { background: "#f3f4f6", color: "#374151" },
      poor: { background: "#fee2e2", color: "#dc2626" },
    };
    return styles[c] || styles.good;
  };

  const InfraForm = () => (
    <div>
      <p style={styles.modalDesc}>Enter the details for the {editing ? "infrastructure asset" : "new infrastructure asset"}</p>
      <div style={styles.field}>
        <label style={styles.label}>Infrastructure Name</label>
        <input style={styles.input} placeholder="e.g., Main Street Bridge" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </div>
      <div style={styles.field}>
        <label style={styles.label}>Type</label>
        <input style={styles.input} placeholder="e.g., Bridge, Road, Water Facility" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} />
      </div>
      <div style={styles.field}>
        <label style={styles.label}>Location</label>
        <input style={styles.input} placeholder="e.g., Downtown - Main Street" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
      </div>
      <div style={styles.field}>
        <label style={styles.label}>Condition</label>
        <select style={styles.select} value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })}>
          <option>Excellent</option>
          <option>Good</option>
          <option>Fair</option>
          <option>Poor</option>
        </select>
      </div>
      <div style={styles.field}>
        <label style={styles.label}>Last Inspection Date</label>
        <input type="date" style={styles.input} value={form.lastInspected} onChange={(e) => setForm({ ...form, lastInspected: e.target.value })} />
      </div>
      <div style={styles.field}>
        <label style={styles.label}>Details</label>
        <textarea
          style={styles.textarea}
          placeholder="Additional information about the infrastructure..."
          value={form.details}
          onChange={(e) => setForm({ ...form, details: e.target.value })}
        />
      </div>
      <div style={styles.btnRow}>
        <button style={styles.cancelBtn} onClick={() => { setShowAdd(false); setEditing(null); resetForm(); }}>Cancel</button>
        <button style={styles.saveBtn} onClick={editing ? handleUpdate : handleAdd}>
          {editing ? "Update Infrastructure" : "Add Infrastructure"}
        </button>
      </div>
    </div>
  );

  return (
    <div style={styles.container}>
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.title}>Infrastructure</h1>
          <p style={styles.subtitle}>Monitor and manage city infrastructure assets</p>
        </div>
        <button style={styles.addBtn} onClick={() => { resetForm(); setShowAdd(true); }}>
          + Add Infrastructure
        </button>
      </div>

      <div style={styles.grid}>
        {infrastructure.map((item) => {
          const condStyle = getConditionStyle(item.condition);
          return (
            <div key={item.id} style={styles.card}>
              <div style={styles.cardTop}>
                <div style={{ ...styles.iconWrap, background: "#f5f3ff" }}>🔧</div>
                <div style={styles.cardInfo}>
                  <div style={styles.cardName}>{item.name}</div>
                  <span style={styles.typeTag}>{item.type}</span>
                </div>
                <div style={styles.actions}>
                  <button style={styles.editBtn} onClick={() => handleEdit(item)}>✏</button>
                  <button style={styles.deleteBtn} onClick={() => handleDelete(item.id)}>🗑</button>
                </div>
              </div>
              {item.location && <div style={styles.meta}>📍 {item.location}</div>}
              {item.lastInspected && <div style={styles.meta}>📅 Inspected: {item.lastInspected}</div>}
              {item.details && <p style={styles.details}>{item.details}</p>}
              <div style={styles.condBadge}>
                <span style={{ background: condStyle.background, color: condStyle.color, padding: "4px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "600" }}>
                  Condition: {item.condition}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {(showAdd || editing) && (
        <Modal title={editing ? "Edit Infrastructure" : "Add New Infrastructure"} onClose={() => { setShowAdd(false); setEditing(null); resetForm(); }}>
          <InfraForm />
        </Modal>
      )}
    </div>
  );
}

const styles = {
  container: { padding: "24px", fontFamily: "'Segoe UI', sans-serif" },
  pageHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" },
  title: { fontSize: "28px", fontWeight: "800", margin: "0 0 4px 0" },
  subtitle: { color: "#666", margin: 0, fontSize: "14px" },
  addBtn: { background: "#1a1a1a", color: "white", border: "none", padding: "10px 20px", borderRadius: "8px", fontSize: "14px", fontWeight: "700", cursor: "pointer" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" },
  card: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  cardTop: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" },
  iconWrap: { borderRadius: "8px", padding: "10px", fontSize: "18px" },
  cardInfo: { flex: 1 },
  cardName: { fontWeight: "700", fontSize: "15px", marginBottom: "4px" },
  typeTag: { background: "#f3f4f6", padding: "2px 8px", borderRadius: "4px", fontSize: "11px", color: "#555" },
  actions: { display: "flex", gap: "8px" },
  editBtn: { background: "none", border: "none", cursor: "pointer", fontSize: "16px", padding: "4px" },
  deleteBtn: { background: "none", border: "none", cursor: "pointer", fontSize: "16px", padding: "4px", color: "#dc2626" },
  meta: { fontSize: "13px", color: "#888", marginBottom: "4px" },
  details: { color: "#555", fontSize: "13px", margin: "8px 0" },
  condBadge: { marginTop: "10px" },
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
  modal: { background: "white", borderRadius: "16px", padding: "28px", width: "500px", maxHeight: "90vh", overflowY: "auto" },
  modalHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" },
  modalTitle: { fontWeight: "800", fontSize: "18px", margin: 0 },
  modalDesc: { color: "#666", fontSize: "13px", margin: "0 0 20px 0" },
  closeBtn: { background: "none", border: "none", fontSize: "18px", cursor: "pointer", color: "#999" },
  field: { marginBottom: "16px" },
  label: { display: "block", fontWeight: "600", marginBottom: "6px", fontSize: "14px" },
  input: { width: "100%", padding: "10px 12px", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "14px", outline: "none", boxSizing: "border-box" },
  textarea: { width: "100%", padding: "10px 12px", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "14px", outline: "none", minHeight: "80px", resize: "vertical", boxSizing: "border-box", fontFamily: "inherit" },
  select: { width: "100%", padding: "10px 12px", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "14px", background: "white", outline: "none" },
  btnRow: { display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" },
  cancelBtn: { padding: "10px 20px", border: "1px solid #e5e7eb", borderRadius: "8px", background: "white", cursor: "pointer", fontSize: "14px" },
  saveBtn: { padding: "10px 20px", background: "#1a1a1a", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: "700" },
};
