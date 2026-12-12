import { API_BASE_URL } from '../../services/api';

const statusLabels = {
  uploaded: 'Uploaded', assigned: 'Assigned', collected: 'Collected',
  in_transit: 'In Transit', delivered: 'Delivered', recycled: 'Recycled', cancelled: 'Cancelled',
};

export default function ScrapLotCard({ lot, actions = [], onTrack, onQR }) {
  const formatDate = (d) =>
    d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

  const rawPhoto = (Array.isArray(lot.photos) && lot.photos[0]) || lot.photoUrl || lot.imageUrl || lot.photo || lot.image || '';
  const photoPath = typeof rawPhoto === 'string' ? rawPhoto : rawPhoto?.url || rawPhoto?.photoUrl || '';
  const photo = photoPath ? (photoPath.startsWith('http') ? photoPath : `${API_BASE_URL}${photoPath}`) : '';

  return (
    <div className="scrap-card">
      {photo && (
        <div className="scrap-card-image">
          <img
            src={photo}
            alt={`${lot.material || 'Scrap'} photo`}
            style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px', marginBottom: '12px' }}
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        </div>
      )}

      <div className="scrap-card-header">
        <span className="scrap-id">{lot.scrapLotId}</span>
        <span className={`scrap-status status-${lot.status}`}>{statusLabels[lot.status] || lot.status}</span>
      </div>

      <h4 className="scrap-title">{lot.material}</h4>
        {/* ✅ RECURRING BADGE */}
      {lot.isRecurring && (
        <span style={{ display: 'inline-block', background: '#e0e7ff', color: '#4338ca', fontSize: '0.7rem', fontWeight: 'bold', padding: '2px 8px', borderRadius: '10px', marginBottom: '8px' }}>
          <i className="fas fa-redo"></i> {lot.recurringFrequency?.toUpperCase()} PICKUP
        </span>
      )}
      <p className="scrap-description">{lot.description || `Scrap lot of ${lot.material}`}</p>

      <div className="scrap-meta">
        <div className="scrap-meta-item">
          <i className="fas fa-weight-scale"></i>
          {lot.actualWeight || lot.estimatedWeight || 0} kg
        </div>
        <div className="scrap-meta-item">
          <i className="fas fa-location-dot"></i>
          {lot.pickupAddress?.city || 'N/A'}
        </div>
        
        {/* ✅ Show Scheduled Pickup if it exists */}
        {lot.scheduledPickupAt ? (
          <div className="scrap-meta-item scheduled">
            <i className="fas fa-calendar-alt"></i>
            {new Date(lot.scheduledPickupAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
          </div>
        ) : (
          <div className="scrap-meta-item">
            <i className="fas fa-calendar"></i>
            {formatDate(lot.createdAt)}
          </div>
        )}

        {lot.estimatedPrice > 0 && (
          <div className="scrap-meta-item">
            <i className="fas fa-rupee-sign"></i>
            {lot.estimatedPrice}
          </div>
        )}
      </div>

      {(actions.length > 0 || onTrack || onQR) && (
        <div className="scrap-actions">
          {onQR && (
            <button className="btn-sm btn-sm-outline" onClick={() => onQR(lot)} style={{ flex: '0 0 auto', padding: '8px 12px' }} title="Show QR Code">
              <i className="fas fa-qrcode"></i>
            </button>
          )}
          {onTrack && (
            <button className="btn-sm btn-sm-outline" onClick={() => onTrack(lot)} style={{ flex: '0 0 auto', padding: '8px 12px' }} title="Track Journey">
              <i className="fas fa-route"></i>
            </button>
          )}
          {actions.map((action, i) => (
            <button key={i} className={`btn-sm btn-sm-${action.variant || 'primary'}`} onClick={() => action.onClick(lot)}>
              {action.icon && <i className={action.icon}></i>} {action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}