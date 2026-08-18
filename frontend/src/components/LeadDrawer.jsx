import { useState } from "react";

function formatDateTime(iso) {
  return new Date(iso).toLocaleString(undefined, {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function LeadDrawer({ lead, onClose, onAddNote, onDeleteNote, onDeleteLead, onStatusChange }) {
  const [noteText, setNoteText] = useState("");
  const [saving, setSaving] = useState(false);

  if (!lead) return null;

  async function handleAddNote(e) {
    e.preventDefault();
    if (!noteText.trim()) return;
    setSaving(true);
    await onAddNote(lead._id, noteText.trim());
    setNoteText("");
    setSaving(false);
  }

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <div>
            <h2>{lead.name}</h2>
            <p className="muted">{lead.email}{lead.phone ? ` · ${lead.phone}` : ""}</p>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="drawer-section">
          <label className="field-label">Status</label>
          <select
            className={`status-select status-${lead.status} status-select-lg`}
            value={lead.status}
            onChange={(e) => onStatusChange(lead._id, e.target.value)}
          >
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="converted">Converted</option>
            <option value="lost">Lost</option>
          </select>
        </div>

        <div className="drawer-section">
          <label className="field-label">Source</label>
          <p>{lead.source}</p>
        </div>

        {lead.message && (
          <div className="drawer-section">
            <label className="field-label">Original message</label>
            <p className="lead-message">{lead.message}</p>
          </div>
        )}

        <div className="drawer-section">
          <label className="field-label">Follow-up notes</label>

          <form onSubmit={handleAddNote} className="note-form">
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Add a follow-up note… e.g. 'Called on Tuesday, sending proposal next.'"
              rows={2}
            />
            <button type="submit" className="btn btn-secondary" disabled={saving || !noteText.trim()}>
              {saving ? "Adding…" : "Add note"}
            </button>
          </form>

          <ul className="note-list">
            {lead.notes?.length === 0 && <li className="muted note-empty">No notes yet.</li>}
            {[...(lead.notes || [])].reverse().map((note) => (
              <li key={note._id} className="note-item">
                <div>
                  <p>{note.text}</p>
                  <span className="muted note-time">{formatDateTime(note.createdAt)}</span>
                </div>
                <button
                  className="icon-btn small"
                  onClick={() => onDeleteNote(lead._id, note._id)}
                  aria-label="Delete note"
                  title="Delete note"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="drawer-footer">
          <button
            className="btn btn-danger-ghost"
            onClick={() => {
              if (confirm(`Delete ${lead.name}? This can't be undone.`)) {
                onDeleteLead(lead._id);
              }
            }}
          >
            Delete lead
          </button>
        </div>
      </aside>
    </div>
  );
}
