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

export default function PublicServices() {
  const { publicServices, addService, updateService, deleteService } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", category: "", description: "", contact: "", operatingHours: "", status: "operational" });

  const resetForm = () => setForm({ name: "", category: "", description: "", contact: "", operatingHours: "", status: "operational" });

  const handleAdd = () => {
    if (!form.name) return alert("Service name required");
    addService(form);
    resetForm();
    setShowAdd(false);
  };

  const handleEdit = (service) => {
    setEditing(service);
    setForm({ ...service });
  };

  const handleUpdate = () => {
    updateService(editing.id, form);
    setEditing(null);
    resetForm();
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this service?")) deleteService(id);
  };

  const getStatusStyle = (s) => ({
    background: s === "operational" ? "#1a1a1a" : "#f3f4f6",
    color: s === "operational" ? "white" : "#374151",
    padding: "4px 10px",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: "600",
  });

  const ServiceForm = () => (
    <div>
      <p style={styles.modalDesc}>Enter the details for the {editing ? "service" : "new public service"}</p>
      {["name", "category", "contact", "operatingHours"].map((field) => (
        <div key={field} style={styles.field}>
          <label style={styles.label}>
            {field === "operatingHours" ? "Operating Hours" : field.charAt(0).toUpperCase() + field.slice(1)}
          </label>
          <input
            style={styles.input}
            placeholder={
              field === "name" ? "e.g., City Public Library" :
              field === "category" ? "e.g., Education, Healthcare, Transportation" :
              field === "contact" ? "e.g., (555) 123-4567" :
              "e.g., Mon-Fri: 9AM-5PM"
            }
            value={form[field]}
            onChange={(e) => setForm({ ...form, [field]: e.target.value })}
          />
        </div>
      ))}
      <div style={styles.field}>
        <label style={styles.label}>Description</label>
        <textarea
          style={styles.textarea}
          placeholder="Describe the service..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </div>
      <div style={styles.field}>
        <label style={styles.label}>Status</label>
        <select style={styles.select} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="operational">Operational</option>
          <option value="maintenance">Maintenance</option>
          <option value="closed">Closed</option>
        </select>
      </div>
      <div style={styles.btnRow}>
        <button style={styles.cancelBtn} onClick={() => { setShowAdd(false); setEditing(null); resetForm(); }}>Cancel</button>
        <button style={styles.saveBtn} onClick={editing ? handleUpdate : handleAdd}>
          {editing ? "Update Service" : "Add Service"}
        </button>
      </div>
    </div>
  );

  return (
    <div style={styles.container}>
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.title}>Public Services</h1>
          <p style={styles.subtitle}>Manage city public services and facilities</p>
        </div>
        <button style={styles.addBtn} onClick={() => { resetForm(); setShowAdd(true); }}>
          + Add Service
        </button>
      </div>

      <div style={styles.grid}>
        {publicServices.map((service) => (
          <div key={service.id} style={styles.card}>
            <div style={styles.cardTop}>
              <div style={{ ...styles.iconWrap, background: "#eff6ff" }}>🏛</div>
              <div style={styles.cardInfo}>
                <div style={styles.cardName}>{service.name}</div>
                <span style={styles.catTag}>{service.category}</span>
              </div>
            </div>
            <p style={styles.cardDesc}>{service.description}</p>
            {service.contact && <div style={styles.meta}>📞 {service.contact}</div>}
            {service.operatingHours && <div style={styles.meta}>🕐 {service.operatingHours}</div>}
            <div style={styles.cardFooter}>
              <span style={getStatusStyle(service.status)}>{service.status}</span>
              <div style={styles.actions}>
                <button style={styles.editBtn} onClick={() => handleEdit(service)}>✏</button>
                <button style={styles.deleteBtn} onClick={() => handleDelete(service.id)}>🗑</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {(showAdd || editing) && (
        <Modal title={editing ? "Edit Service" : "Add New Service"} onClose={() => { setShowAdd(false); setEditing(null); resetForm(); }}>
          <ServiceForm />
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
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" },
  card: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  cardTop: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" },
  iconWrap: { borderRadius: "8px", padding: "10px", fontSize: "18px" },
  cardInfo: {},
  cardName: { fontWeight: "700", fontSize: "15px", marginBottom: "4px" },
  catTag: { background: "#f3f4f6", padding: "2px 8px", borderRadius: "4px", fontSize: "11px", color: "#555" },
  cardDesc: { color: "#666", fontSize: "13px", margin: "0 0 10px 0" },
  meta: { fontSize: "13px", color: "#888", marginBottom: "4px" },
  cardFooter: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px" },
  actions: { display: "flex", gap: "8px" },
  editBtn: { background: "none", border: "none", cursor: "pointer", fontSize: "16px", padding: "4px" },
  deleteBtn: { background: "none", border: "none", cursor: "pointer", fontSize: "16px", padding: "4px", color: "#dc2626" },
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
