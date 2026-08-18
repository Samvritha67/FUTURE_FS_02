import { useEffect, useState, useCallback } from "react";
import api from "../api.js";
import { useAuth } from "../AuthContext.jsx";
import StatsBar from "../components/StatsBar.jsx";
import LeadTable from "../components/LeadTable.jsx";
import LeadDrawer from "../components/LeadDrawer.jsx";
import NewLeadModal from "../components/NewLeadModal.jsx";

export default function Dashboard() {
  const { admin, logout } = useAuth();
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedLead, setSelectedLead] = useState(null);
  const [showNewModal, setShowNewModal] = useState(false);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (statusFilter) params.status = statusFilter;
      const { data } = await api.get("/leads", { params });
      setLeads(data);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  const fetchStats = useCallback(async () => {
    const { data } = await api.get("/leads/stats/summary");
    setStats(data);
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  useEffect(() => {
    const timer = setTimeout(fetchLeads, 250); // debounce search typing
    return () => clearTimeout(timer);
  }, [fetchLeads]);

  async function handleStatusChange(id, status) {
    const { data } = await api.patch(`/leads/${id}`, { status });
    setLeads((prev) => prev.map((l) => (l._id === id ? data : l)));
    if (selectedLead?._id === id) setSelectedLead(data);
    fetchStats();
  }

  async function handleAddNote(id, text) {
    const { data } = await api.post(`/leads/${id}/notes`, { text });
    setLeads((prev) => prev.map((l) => (l._id === id ? data : l)));
    setSelectedLead(data);
  }

  async function handleDeleteNote(id, noteId) {
    const { data } = await api.delete(`/leads/${id}/notes/${noteId}`);
    setLeads((prev) => prev.map((l) => (l._id === id ? data : l)));
    setSelectedLead(data);
  }

  async function handleDeleteLead(id) {
    await api.delete(`/leads/${id}`);
    setLeads((prev) => prev.filter((l) => l._id !== id));
    setSelectedLead(null);
    fetchStats();
  }

  async function handleCreateLead(form) {
    const { data } = await api.post("/leads", form);
    setLeads((prev) => [data, ...prev]);
    fetchStats();
  }

  return (
    <div className="dashboard">
      <header className="topbar">
        <div className="topbar-brand">
          <span className="brand-mark">CRM</span>
          <span className="brand-title">Client Lead Management</span>
        </div>
        <div className="topbar-actions">
          <span className="muted">{admin?.email}</span>
          <button className="btn btn-secondary" onClick={() => setShowNewModal(true)}>
            + Add lead
          </button>
          <button className="btn btn-ghost" onClick={logout}>
            Log out
          </button>
        </div>
      </header>

      <main className="dashboard-body">
        <StatsBar stats={stats} />

        <div className="toolbar">
          <input
            className="search-input"
            placeholder="Search by name, email, or source…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All statuses</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="converted">Converted</option>
            <option value="lost">Lost</option>
          </select>
        </div>

        <LeadTable
          leads={leads}
          loading={loading}
          onOpenLead={setSelectedLead}
          onStatusChange={handleStatusChange}
        />
      </main>

      <LeadDrawer
        lead={selectedLead}
        onClose={() => setSelectedLead(null)}
        onAddNote={handleAddNote}
        onDeleteNote={handleDeleteNote}
        onDeleteLead={handleDeleteLead}
        onStatusChange={handleStatusChange}
      />

      {showNewModal && (
        <NewLeadModal onClose={() => setShowNewModal(false)} onCreate={handleCreateLead} />
      )}
    </div>
  );
}
