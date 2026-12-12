import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../../services/api';
import StatsCard from '../StatsCard';
import ScrapLotCard from '../ScrapLotCard';
import EmptyState from '../EmptyState';
import AnalyticsCharts from '../AnalyticsCharts';
import TrackLotModal from '../TrackLotModal';
import QRCodeModal from '../QRCodeModal';
import MapViewModal from '../MapViewModal'; // ✅ New Import for Map
import { generatePDFReport } from '../../../utils/generateReport';
import { useAuth } from '../../../context/AuthContext';

export default function KabadiwalaDashboard({ activeTab }) {
  const [availableLots, setAvailableLots] = useState([]);
  const [myPickups, setMyPickups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [trackingLot, setTrackingLot] = useState(null);
  const [qrLot, setQrLot] = useState(null);
  const [mapLot, setMapLot] = useState(null); // ✅ State for Map Modal
  const [updatingLocation, setUpdatingLocation] = useState(false);

  const { user } = useAuth();

  const fetchData = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/scrap-lots');
      
      // ✅ Filter available lots to include targeted direct requests
      setAvailableLots(
        data.filter((l) => 
          (!l.collector && l.status === 'uploaded') || 
          (l.targetPickupRequest === user._id)
        )
      );
      
      setMyPickups(data.filter((l) => l.collector));
    } catch (err) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ Popup Notification for Direct Requests
  useEffect(() => {
    if (availableLots.length > 0) {
      const directRequests = availableLots.filter(l => l.targetPickupRequest === user._id);
      if (directRequests.length > 0) {
        toast.success(`🔔 You have a new direct pickup request from a user!`, { duration: 5000 });
      }
    }
  }, [availableLots, user._id]);

  const handleCollect = async (lot) => {
    const weight = prompt(`Enter actual weight for ${lot.material} (estimated: ${lot.estimatedWeight} kg):`, lot.estimatedWeight);
    if (!weight) return;

    const price = prompt('Enter agreed price (₹):', lot.estimatedPrice || 0);
    if (price === null) return;

    try {
      await api.patch(`/scrap-lots/${lot._id}/collect`, {
        actualWeight: Number(weight),
        agreedPrice: Number(price),
      });
      toast.success('Scrap lot collected!');
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Collection failed');
    }
  };

  const handleUpdateLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser');
      return;
    }

    setUpdatingLocation(true);
    
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          
          await api.put('/auth/location', {
            lat: latitude,
            lng: longitude,
            address: 'Updated via GPS'
          });

          toast.success('Your live location has been updated!');
          fetchData();
        } catch (err) {
          toast.error('Failed to save location to database');
        } finally {
          setUpdatingLocation(false);
        }
      },
      (error) => {
        toast.error('Please allow location access to update.');
        setUpdatingLocation(false);
      }
    );
  };

  const handleDeliverToRecycler = async (lot) => {
    if (!window.confirm(`Mark ${lot.material} (${lot.actualWeight || lot.estimatedWeight} kg) as delivered?`)) return;

    try {
      await api.patch(`/scrap-lots/${lot._id}/deliver`);
      toast.success('Marked as delivered!');
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update');
    }
  };

  const totalEarnings = myPickups.reduce((sum, l) => sum + (l.agreedPrice || 0), 0);

  const handleDownloadReport = () => {
    const stats = {
      collected: myPickups.length,
      earnings: totalEarnings,
      pending: myPickups.filter(l => l.status === 'collected').length,
    };
    generatePDFReport('kabadiwala', user, stats, myPickups);
  };

  return (
    <>
      <div className="dashboard-header">
        <div>
          <h1>Kabadiwala Dashboard</h1>
          <p>Collect scrap from users and deliver to authorized recyclers.</p>
        </div>
        <div className="dashboard-actions">
          <button className="btn btn-outline" onClick={handleDownloadReport} style={{ color: '#ef4444', borderColor: '#ef4444' }}>
            <i className="fas fa-file-pdf"></i> Download Report
          </button>
          <button 
            className="btn btn-outline" 
            onClick={handleUpdateLocation} 
            disabled={updatingLocation}
            style={{ color: 'var(--primary)', borderColor: 'var(--primary)' }}
          >
            {updatingLocation ? (
               <><i className="fas fa-spinner fa-spin"></i> Locating...</>
            ) : (
               <><i className="fas fa-map-marker-alt"></i> Update My Location</>
            )}
          </button>
          <button className="btn btn-outline" onClick={fetchData}>
            <i className="fas fa-sync-alt"></i> Refresh
          </button>
        </div>
      </div>

      {/* ✅ OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <>
          <div className="wallet-card">
            <div className="wallet-label">Total Earnings</div>
            <div className="wallet-amount">₹ {totalEarnings.toLocaleString('en-IN')}</div>
            <div className="wallet-sub">From {myPickups.length} completed collections</div>
          </div>

          <div className="stats-grid">
            <StatsCard icon="fas fa-truck-pickup" value={myPickups.length} label="My Pickups" />
            <StatsCard icon="fas fa-box-open" value={availableLots.length} label="Available Nearby" />
            <StatsCard icon="fas fa-check-circle" value={myPickups.filter((l) => l.status === 'recycled').length} label="Delivered" />
            <StatsCard icon="fas fa-star" value="4.8" label="Rating" />
          </div>

          {!loading && <AnalyticsCharts lots={myPickups} />}
        </>
      )}

      {/* ✅ AVAILABLE PICKUPS TAB */}
      {(activeTab === 'overview' || activeTab === 'available') && (
        <div className="dashboard-section">
          <div className="section-heading">
            <h2>Available Pickups <span className="count">{availableLots.length}</span></h2>
          </div>

          {loading ? (
            <div className="dashboard-loading"><div className="spinner"></div></div>
          ) : availableLots.length === 0 ? (
            <EmptyState icon="fas fa-inbox" title="No pickups available" description="New scrap lots will appear here when users upload." />
          ) : (
            <div className="lots-grid">
              {availableLots.map((lot) => (
  <ScrapLotCard
    key={lot._id}
    lot={lot}
    onTrack={(l) => setTrackingLot(l)}
    onQR={(l) => setQrLot(l)}
    actions={
      lot.description === 'Direct Pickup Request from Map' 
        ? [
            // For direct requests, show BOTH Map and Accept buttons
            { 
              label: 'View Map', 
              icon: 'fas fa-map-marker-alt', 
              variant: 'outline', 
              onClick: () => setMapLot(lot) 
            },
            { 
              label: 'Accept', 
              icon: 'fas fa-check', 
              variant: 'primary', 
              onClick: handleCollect 
            }
          ]
        : [
            // For normal uploads, just show Accept
            { 
              label: 'Accept & Collect', 
              icon: 'fas fa-check', 
              variant: 'primary', 
              onClick: handleCollect 
            }
          ]
    }
  />
))}
            </div>
          )}
        </div>
      )}

      {/* ✅ MY COLLECTIONS TAB */}
      {(activeTab === 'overview' || activeTab === 'collections') && (
        <div className="dashboard-section">
          <div className="section-heading">
            <h2>My Collections <span className="count">{myPickups.length}</span></h2>
          </div>

          {loading ? (
            <div className="dashboard-loading"><div className="spinner"></div></div>
          ) : myPickups.length === 0 ? (
            <EmptyState icon="fas fa-truck" title="No collections yet" description="Accept a pickup above to start collecting." />
          ) : (
            <div className="lots-grid">
              {myPickups.map((lot) => (
                <ScrapLotCard
                  key={lot._id}
                  lot={lot}
                  onTrack={(l) => setTrackingLot(l)}
                  onQR={(l) => setQrLot(l)}
                  actions={
                    lot.status === 'collected'
                      ? [{ label: 'Deliver to Recycler', icon: 'fas fa-truck-fast', variant: 'primary', onClick: handleDeliverToRecycler }]
                      : []
                  }
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ✅ ALL MODALS */}
      {trackingLot && <TrackLotModal lot={trackingLot} onClose={() => setTrackingLot(null)} />}
      {qrLot && <QRCodeModal lot={qrLot} onClose={() => setQrLot(null)} />}
      {mapLot && <MapViewModal lot={mapLot} onClose={() => setMapLot(null)} />}
    </>
  );
}