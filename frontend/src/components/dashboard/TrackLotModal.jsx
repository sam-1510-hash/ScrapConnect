export default function TrackLotModal({ lot, onClose, inline = false }) {
  if (!lot) return null;

  const stages = [
    { id: 'uploaded', label: 'Uploaded', icon: 'fas fa-cloud-upload-alt' },
    { id: 'collected', label: 'Collected', icon: 'fas fa-truck-pickup' },
    { id: 'delivered', label: 'Delivered', icon: 'fas fa-truck-fast' },
    { id: 'recycled', label: 'Recycled', icon: 'fas fa-recycle' },
  ];

  const currentStageIndex = stages.findIndex((s) => s.id === lot.status);
  const isCancelled = lot.status === 'cancelled';

  const content = (
    <div className="track-container" style={{ padding: inline ? '0' : '20px 10px' }}>
      {isCancelled ? (
        <div className="track-cancelled">
          <i className="fas fa-times-circle"></i>
          <h3>This lot was cancelled</h3>
        </div>
      ) : (
        <div className="track-timeline">
          {stages.map((stage, index) => {
            const isCompleted = index <= currentStageIndex;
            const isActive = index === currentStageIndex;

            const timelineEvent = lot.timeline?.find((t) => t.status === stage.id);
            const timeStr = timelineEvent
              ? new Date(timelineEvent.timestamp).toLocaleString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit',
                })
              : null;

            return (
              <div
                key={stage.id}
                className={`track-step ${isCompleted ? 'completed' : ''} ${
                  isActive ? 'active' : ''
                }`}
              >
                <div className="track-icon">
                  <i className={isCompleted ? 'fas fa-check' : stage.icon}></i>
                </div>
                <div className="track-content">
                  <h4>{stage.label}</h4>
                  {timeStr ? (
                    <p>{timeStr}</p>
                  ) : (
                    <p className="text-muted">Pending</p>
                  )}
                </div>
                {index < stages.length - 1 && (
                  <div
                    className={`track-line ${
                      isCompleted && index < currentStageIndex ? 'completed' : ''
                    }`}
                  ></div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  if (inline) {
    return content;
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal track-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>Track Scrap Journey</h2>
            <p>Lot ID: <strong>{lot.scrapLotId}</strong> ({lot.material})</p>
          </div>
          <button className="modal-close" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        {content}
      </div>
    </div>
  );
}