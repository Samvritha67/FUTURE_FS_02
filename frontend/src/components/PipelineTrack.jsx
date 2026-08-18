const STAGES = ["new", "contacted", "converted"];

// A small horizontal tracker showing how far a lead has moved through the
// pipeline. "lost" is shown as a break in the track rather than a stage.
export default function PipelineTrack({ status }) {
  if (status === "lost") {
    return (
      <div className="pipeline-track pipeline-lost" title="Lead marked as lost">
        <span className="pipeline-lost-dot" />
        <span className="pipeline-lost-label">Lost</span>
      </div>
    );
  }

  const currentIndex = STAGES.indexOf(status);

  return (
    <div className="pipeline-track" title={`Stage: ${status}`}>
      {STAGES.map((stage, i) => (
        <span
          key={stage}
          className={
            "pipeline-dot" +
            (i < currentIndex ? " filled" : "") +
            (i === currentIndex ? " current" : "")
          }
        />
      ))}
    </div>
  );
}
