import { useState } from "react";

const EMPTY = { name: "", email: "", phone: "", source: "Website Contact Form", message: "" };

export default function NewLeadModal({ onClose, onCreate }) {
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.email.trim()) {
      setError("Name and email are required.");
      return;
    }
    setSaving(true);
    try {
      await onCreate(form);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Could not add lead.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h2>Add a lead manually</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="stack-form">
          <label>
            Name
            <input value={form.name} onChange={(e) => update("name", e.target.value)} required />
          </label>
          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              required
            />
          </label>
          <label>
            Phone
            <input value={form.phone} onChange={(e) => update("phone", e.target.value)} />
          </label>
          <label>
            Source
            <input value={form.source} onChange={(e) => update("source", e.target.value)} />
          </label>
          <label>
            Message
            <textarea
              rows={3}
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
            />
          </label>

          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="btn btn-primary btn-block" disabled={saving}>
            {saving ? "Adding…" : "Add lead"}
          </button>
        </form>
      </div>
    </div>
  );
}
