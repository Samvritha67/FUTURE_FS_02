import PipelineTrack from "./PipelineTrack.jsx";

const STATUS_LABEL = {
  new: "New",
  contacted: "Contacted",
  converted: "Converted",
  lost: "Lost",
};

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function LeadTable({ leads, onOpenLead, onStatusChange, loading }) {
  if (loading) {
    return <div className="table-empty">Loading leads…</div>;
  }

  if (!leads.length) {
    return (
      <div className="table-empty">
        <p>No leads match your filters yet.</p>
        <span>New submissions from your website's contact form will show up here.</span>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="lead-table">
        <thead>
          <tr>
            <th>Lead</th>
            <th>Source</th>
            <th>Pipeline</th>
            <th>Status</th>
            <th>Received</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead._id} onClick={() => onOpenLead(lead)} className="lead-row">
              <td>
                <div className="lead-name">{lead.name}</div>
                <div className="lead-email">{lead.email}</div>
              </td>
              <td>
                <span className="source-chip">{lead.source}</span>
              </td>
              <td>
                <PipelineTrack status={lead.status} />
              </td>
              <td onClick={(e) => e.stopPropagation()}>
                <select
                  className={`status-select status-${lead.status}`}
                  value={lead.status}
                  onChange={(e) => onStatusChange(lead._id, e.target.value)}
                >
                  {Object.entries(STATUS_LABEL).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </td>
              <td className="muted">{formatDate(lead.createdAt)}</td>
              <td className="muted">{lead.notes?.length || 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
