import QRCode from 'react-qr-code';

export default function QRCodeModal({ lot, onClose }) {
  if (!lot) return null;

  // The QR code points to the tracking route (conceptually)
  const trackingUrl = `${window.location.origin}/track/${lot.scrapLotId}`;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal qr-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>Scrap Lot QR Code</h2>
            <p>Scan to track this lot</p>
          </div>
          <button className="modal-close" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="qr-container">
          <div className="qr-wrapper">
            <QRCode
              value={trackingUrl}
              size={200}
              bgColor="#ffffff"
              fgColor="#0f6e4a"
              level="H" // High error correction
            />
          </div>
          
          <div className="qr-details">
            <h3>{lot.scrapLotId}</h3>
            <p className="qr-material">{lot.material?.toUpperCase()}</p>
            <p className="qr-hint">
              <i className="fas fa-info-circle"></i> 
              Print this and stick it on the scrap bag!
            </p>
          </div>
        </div>

        <button
          className="btn btn-primary"
          style={{ width: '100%', marginTop: '24px' }}
          onClick={() => window.print()}
        >
          <i className="fas fa-print"></i> Print QR Code
        </button>
      </div>
    </div>
  );
}