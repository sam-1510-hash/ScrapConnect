import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../../services/api';
import StatsCard from '../StatsCard';
import ScrapLotCard from '../ScrapLotCard';
import EmptyState from '../EmptyState';
import UploadScrapModal from '../UploadScrapModal';
import GreenImpactCard from '../GreenImpactCard';
import TrackLotModal from '../TrackLotModal';
import QRCodeModal from '../QRCodeModal';
import SchedulePickupModal from '../SchedulePickupModal';
import { generatePDFReport } from '../../../utils/generateReport';
import { useAuth } from '../../../context/AuthContext';
import NearbyMap from '../NearbyMap';
const filterTabs = [
  { id: 'all', label: 'All' },
  { id: 'uploaded', label: 'Pending Pickup' },
  { id: 'collected', label: 'Collected' },
  { id: 'recycled', label: 'Recycled' },
];

export default function UserDashboard({ activeTab, setActiveTab }) {
  const [lots, setLots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedLot, setSelectedLot] = useState(null);
  const [trackingLot, setTrackingLot] = useState(null);
  const [qrLot, setQrLot] = useState(null);

  const { user } = useAuth();

  const fetchLots = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/scrap-lots');
      setLots(data);
    } catch (err) {
      toast.error('Failed to load scrap lots');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLots();
  }, []);

  // ✅ Handle Sidebar Tab logic (e.g., if they click "Uploads" in the sidebar)
  useEffect(() => {
    if (activeTab === 'uploads' && !showModal) {
      setShowModal(true);
      if (setActiveTab) setActiveTab('overview'); // Reset back to overview after opening
    }
  }, [activeTab, setActiveTab, showModal]);

  // ✅ Reminder Notification Effect
  useEffect(() => {
    if (lots.length > 0) {
      const unreadReminders = lots.flatMap((lot) =>
        (lot.reminders || [])
          .filter((r) => !r.read)
          .map((r) => ({ ...r, lotId: lot.scrapLotId }))
      );

      if (unreadReminders.length > 0) {
        toast.success(unreadReminders[0].message, {
          icon: '🔔',
          duration: 6000,
        });
      }
    }
  }, [lots]);

  const filtered =
    filter === 'all' ? lots : lots.filter((l) => l.status === filter);

  const totalWeight = lots.reduce(
    (sum, l) => sum + (l.actualWeight || l.estimatedWeight || 0),
    0
  );

  const totalEarnings = lots
    .filter((l) => l.status === 'recycled')
    .reduce((sum, l) => sum + (l.finalPrice || l.agreedPrice || 0), 0);

  const pendingCount = lots.filter((l) => l.status === 'uploaded').length;

  const totalCo2 = lots.reduce(
    (sum, lot) => sum + (Number(lot.co2Saved) || 0),
    0
  );
  
  const totalTrees = lots.reduce(
    (sum, lot) => sum + (Number(lot.treesSaved) || 0),
    0
  );

  const handleDownloadReport = () => {
    const stats = {
      uploads: lots.length,
      earnings: totalEarnings,
      co2: totalCo2.toFixed(1),
    };
    generatePDFReport('user', user, stats, lots);
  };
  // ✅ NEW: RENDER NEARBY MAP VIEW
  if (activeTab === 'nearby') {
    return (
      <div className="dashboard-section">
        <div className="dashboard-header">
          <div>
            <h1>Nearby Kabadiwalas</h1>
            <p>Find verified scrap collectors in your area.</p>
          </div>
        </div>
        <div style={{ marginTop: '24px' }}>
          <NearbyMap />
        </div>
      </div>
    );
  }
  // ✅ 1. RENDER EARNINGS VIEW (If "Earnings" is clicked in the sidebar)
  if (activeTab === 'earnings') {
    return (
      <div className="dashboard-section">
        <div className="dashboard-header">
          <div>
            <h1>My Earnings</h1>
            <p>Track your total revenue from recycled scrap.</p>
          </div>
        </div>
        <div className="wallet-card" style={{ maxWidth: '600px', margin: '40px auto', textAlign: 'center' }}>
          <div className="wallet-label">Total Lifetime Earnings</div>
          <div className="wallet-amount">₹ {totalEarnings.toLocaleString('en-IN')}</div>
          <div className="wallet-sub">From {lots.filter(l => l.status === 'recycled').length} fully recycled lots</div>
          <button className="btn btn-outline" onClick={handleDownloadReport} style={{ marginTop: '32px', color: 'white', borderColor: 'white' }}>
            <i className="fas fa-file-pdf"></i> Download Financial Report
          </button>
        </div>
      </div>
    );
  }

  // ✅ 2. RENDER MAIN OVERVIEW VIEW
  return (
    <>
      <div className="dashboard-header">
        <div>
          <h1>My E-Waste Dashboard</h1>
          <p>Upload e-waste and connect with verified kabadiwalas.</p>
        </div>
        <div className="dashboard-actions">
          <button
            className="btn btn-outline"
            onClick={handleDownloadReport}
            style={{ color: '#ef4444', borderColor: '#ef4444' }}
          >
            <i className="fas fa-file-pdf"></i> Report
          </button>

          <button
            className="btn btn-outline"
            onClick={() => setShowScheduleModal(true)}
            style={{ color: 'var(--primary)', borderColor: 'var(--primary)' }}
          >
            <i className="fas fa-redo"></i> Recurring Pickup
          </button>

          <button
            className="btn btn-primary"
            onClick={() => setShowModal(true)}
          >
            <i className="fas fa-plus"></i> Upload E-Waste
          </button>
        </div>
      </div>

      <GreenImpactCard totalCo2={totalCo2} totalTrees={totalTrees} />

      <div className="stats-grid">
        <StatsCard icon="fas fa-box" value={lots.length} label="Total Uploads" />
        <StatsCard icon="fas fa-clock" value={pendingCount} label="Pending Pickup" />
        <StatsCard icon="fas fa-weight-hanging" value={`${totalWeight.toFixed(1)} kg`} label="Total Weight" />
        <StatsCard icon="fas fa-rupee-sign" value={`₹${totalEarnings}`} label="Total Earnings" />
      </div>

      <div className="dashboard-section">
        <div className="section-heading">
          <h2>
            My Scrap Lots <span className="count">{filtered.length}</span>
          </h2>
        </div>

        <div className="filter-tabs">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              className={`filter-tab ${filter === tab.id ? 'active' : ''}`}
              onClick={() => setFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="dashboard-loading">
            <div className="spinner"></div>
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon="fas fa-box-open"
            title="No scrap lots yet"
            description="Upload your first e-waste to get connected with a kabadiwala near you."
            actionLabel="Upload E-Waste"
            onAction={() => setShowModal(true)}
          />
        ) : (
          <div className="lots-grid">
            {filtered.map((lot) => (
              <ScrapLotCard
                key={lot._id}
                lot={lot}
                onTrack={(l) => setTrackingLot(l)}
                onQR={(l) => setQrLot(l)}
                actions={[
                  {
                    label: 'Details',
                    icon: 'fas fa-eye',
                    variant: 'outline',
                    onClick: (selected) => setSelectedLot(selected),
                  },
                ]}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      {showModal && (
        <UploadScrapModal
          onClose={() => setShowModal(false)}
          onSuccess={fetchLots}
        />
      )}

      {showScheduleModal && (
        <SchedulePickupModal
          onClose={() => setShowScheduleModal(false)}
          onSuccess={fetchLots}
        />
      )}

      {trackingLot && (
        <TrackLotModal lot={trackingLot} onClose={() => setTrackingLot(null)} />
      )}

      {qrLot && <QRCodeModal lot={qrLot} onClose={() => setQrLot(null)} />}

      {selectedLot && (
        <div
          className="scrap-details-overlay"
          onClick={() => setSelectedLot(null)}
        >
          <div
            className="scrap-details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="scrap-details-header">
              <h2>Scrap Lot Details</h2>
              <button
                className="scrap-details-close"
                onClick={() => setSelectedLot(null)}
              >
                &times;
              </button>
            </div>

            {selectedLot.photos?.[0] && (
              <img
                src={
                  selectedLot.photos[0].startsWith('http')
                    ? selectedLot.photos[0]
                    : `${(import.meta.env.VITE_API_URL || '')
                        .replace(/\/api\/?$/, '')
                        .replace(/\/$/, '')}${selectedLot.photos[0]}`
                }
                alt={selectedLot.material}
                className="scrap-details-image"
              />
            )}

            <p><strong>Lot ID:</strong> {selectedLot.scrapLotId}</p>
            <p><strong>Material:</strong> {selectedLot.material}</p>
            <p><strong>Description:</strong> {selectedLot.description || 'N/A'}</p>
            <p><strong>Status:</strong> {selectedLot.status}</p>
            <p><strong>Estimated Weight:</strong> {selectedLot.estimatedWeight ?? 0} kg</p>
            <p><strong>Actual Weight:</strong> {selectedLot.actualWeight ?? 0} kg</p>
            <p><strong>Final Price:</strong> ₹{selectedLot.finalPrice ?? 0}</p>
            <p>
              <strong>Pickup Address:</strong>{' '}
              {[selectedLot.pickupAddress?.line1, selectedLot.pickupAddress?.city, selectedLot.pickupAddress?.pincode].filter(Boolean).join(', ') || 'N/A'}
            </p>

            {selectedLot.scheduledPickupAt && (
              <p>
                <strong>Scheduled For:</strong>{' '}
                {new Date(selectedLot.scheduledPickupAt).toLocaleString('en-IN')}
              </p>
            )}

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setSelectedLot(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}