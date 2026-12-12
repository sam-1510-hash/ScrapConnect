import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../../services/api';
import StatsCard from '../StatsCard';
import ScrapLotCard from '../ScrapLotCard';
import EmptyState from '../EmptyState';
import TrackLotModal from '../TrackLotModal';
import QRCodeModal from '../QRCodeModal';
import { generatePDFReport } from '../../../utils/generateReport';
import { useAuth } from '../../../context/AuthContext';

export default function RecyclerDashboard({ activeTab }) {
  const [incoming, setIncoming] = useState([]);
  const [myProcessed, setMyProcessed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [trackingLot, setTrackingLot] = useState(null);
  const [qrLot, setQrLot] = useState(null);

  const { user } = useAuth();

  const fetchData = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/scrap-lots');
      setIncoming(data.filter((l) => !l.recycler && l.status === 'delivered'));
      setMyProcessed(data.filter((l) => l.recycler && l.status === 'recycled'));
    } catch (err) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleReceive = async (lot) => {
    const weight = prompt(`Enter final verified weight (kg) — collected was ${lot.actualWeight} kg:`, lot.actualWeight || lot.estimatedWeight);
    if (!weight) return;

    const price = prompt(`Enter final price (₹) — agreed was ₹${lot.agreedPrice || 0}:`, lot.agreedPrice || 0);
    if (price === null) return;

    try {
      await api.patch(`/scrap-lots/${lot._id}/receive`, {
        finalWeight: Number(weight),
        finalPrice: Number(price),
      });
      toast.success('Scrap lot processed!');
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const totalProcessedWeight = myProcessed.reduce((sum, l) => sum + (l.finalWeight || 0), 0);
  const totalPaid = myProcessed.reduce((sum, l) => sum + (l.finalPrice || 0), 0);

  const handleDownloadReport = () => {
    const stats = {
      processed: myProcessed.length,
      paid: totalPaid,
      weight: totalProcessedWeight.toFixed(1),
    };
    generatePDFReport('recycler', user, stats, myProcessed);
  };

  return (
    <>
      <div className="dashboard-header">
        <div>
          <h1>Recycler Dashboard</h1>
          <p>Receive scrap lots and confirm processing.</p>
        </div>
        <div className="dashboard-actions">
          <button className="btn btn-outline" onClick={handleDownloadReport} style={{ color: '#ef4444', borderColor: '#ef4444' }}>
            <i className="fas fa-file-pdf"></i> Download Report
          </button>
          <button className="btn btn-outline" onClick={fetchData}>
            <i className="fas fa-sync-alt"></i> Refresh
          </button>
        </div>
      </div>

      {/* ✅ OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="stats-grid">
          <StatsCard icon="fas fa-inbox" value={incoming.length} label="Incoming Lots" />
          <StatsCard icon="fas fa-recycle" value={myProcessed.length} label="Total Processed" />
          <StatsCard icon="fas fa-weight-hanging" value={`${totalProcessedWeight.toFixed(1)} kg`} label="Total Recycled" />
          <StatsCard icon="fas fa-rupee-sign" value={`₹${totalPaid.toLocaleString('en-IN')}`} label="Total Paid" />
        </div>
      )}

      {/* ✅ INCOMING TAB */}
      {(activeTab === 'overview' || activeTab === 'incoming') && (
        <div className="dashboard-section">
          <div className="section-heading">
            <h2>Incoming Scrap Lots <span className="count">{incoming.length}</span></h2>
          </div>

          {loading ? (
            <div className="dashboard-loading"><div className="spinner"></div></div>
          ) : incoming.length === 0 ? (
            <EmptyState icon="fas fa-truck-loading" title="No incoming lots" description="Kabadiwalas will deliver scrap lots here once collected." />
          ) : (
            <div className="lots-grid">
              {incoming.map((lot) => (
                <ScrapLotCard
                  key={lot._id}
                  lot={lot}
                  onTrack={(l) => setTrackingLot(l)}
                  onQR={(l) => setQrLot(l)}
                  actions={[
                    { label: 'Receive & Process', icon: 'fas fa-check-double', variant: 'primary', onClick: handleReceive },
                  ]}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ✅ PROCESSED TAB */}
      {(activeTab === 'overview' || activeTab === 'processed') && (
        <div className="dashboard-section">
          <div className="section-heading">
            <h2>Processed History <span className="count">{myProcessed.length}</span></h2>
          </div>

          {loading ? (
            <div className="dashboard-loading"><div className="spinner"></div></div>
          ) : myProcessed.length === 0 ? (
            <EmptyState icon="fas fa-history" title="No processed lots yet" description="Once you process incoming lots, they will appear here." />
          ) : (
            <div className="lots-grid">
              {myProcessed.map((lot) => (
                <ScrapLotCard
                  key={lot._id}
                  lot={lot}
                  onTrack={(l) => setTrackingLot(l)}
                  onQR={(l) => setQrLot(l)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {trackingLot && <TrackLotModal lot={trackingLot} onClose={() => setTrackingLot(null)} />}
      {qrLot && <QRCodeModal lot={qrLot} onClose={() => setQrLot(null)} />}
    </>
  );
}