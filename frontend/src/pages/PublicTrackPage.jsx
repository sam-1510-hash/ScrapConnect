import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import TrackLotModal from '../components/dashboard/TrackLotModal';

export default function PublicTrackPage() {
  const { lotId } = useParams(); // Gets 'SL-2026-6585' from the URL
  const [lot, setLot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLot = async () => {
      try {
        // Calls the new public backend route
        const { data } = await api.get(`/scrap-lots/track/${lotId}`);
        setLot(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Scrap lot not found');
      } finally {
        setLoading(false);
      }
    };

    if (lotId) fetchLot();
  }, [lotId]);

  return (
    <div className="public-track-page">
      <div className="public-track-header">
        <Link to="/" className="logo">
          <i className="fas fa-recycle"></i> ScrapConnect
        </Link>
        <h1>Live Scrap Tracking</h1>
        <p>Real-time chain of custody verification</p>
      </div>

      {loading ? (
        <div className="dashboard-loading" style={{ minHeight: '40vh' }}>
          <div className="spinner"></div>
          <p>Fetching lot details...</p>
        </div>
      ) : error ? (
        <div className="empty-state" style={{ margin: '40px auto', maxWidth: '500px' }}>
          <i className="fas fa-search" style={{ color: '#ef4444' }}></i>
          <h3>Lot Not Found</h3>
          <p>{error}</p>
          <Link to="/" className="btn btn-primary" style={{ marginTop: '16px' }}>
            Back to Home
          </Link>
        </div>
      ) : (
        <div className="public-track-content">
          <div className="public-lot-card">
            <div className="scrap-card-header">
              <span className="scrap-id">{lot.scrapLotId}</span>
              <span className={`scrap-status status-${lot.status}`}>
                {lot.status.toUpperCase()}
              </span>
            </div>
            
            <h2 style={{ textTransform: 'capitalize', margin: '16px 0 8px' }}>
              {lot.material}
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
              {lot.description || `Scrap lot of ${lot.material}`}
            </p>

            <div className="scrap-meta" style={{ marginBottom: '32px' }}>
              <div className="scrap-meta-item">
                <i className="fas fa-weight-scale"></i>
                {lot.actualWeight || lot.estimatedWeight || 0} kg
              </div>
              <div className="scrap-meta-item">
                <i className="fas fa-location-dot"></i>
                {lot.pickupAddress?.city || 'N/A'}
              </div>
            </div>
            
            {/* Reusing the Track component directly on the page */}
            <div className="public-track-timeline">
              <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', color: 'var(--primary-deeper)' }}>
                Journey Timeline
              </h3>
              <TrackLotModal lot={lot} onClose={() => {}} inline={true} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}