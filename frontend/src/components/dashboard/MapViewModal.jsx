// frontend/src/components/dashboard/MapViewModal.jsx
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function MapViewModal({ lot, onClose }) {
  // Extract coordinates from the address string we saved
  const coords = lot.pickupAddress.line1.replace('Lat: ', '').replace('Lng: ', '').split(',');
  const position = [Number(coords[0]), Number(coords[1])];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '800px', padding: '20px' }}>
        <div className="modal-header">
          <h2>Pickup Location</h2>
          <button className="modal-close" onClick={onClose}><i className="fas fa-times"></i></button>
        </div>
        <div style={{ height: '400px', borderRadius: '16px', overflow: 'hidden' }}>
          <MapContainer center={position} zoom={15} style={{ height: '100%', width: '100%' }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={position}><Popup>User Location</Popup></Marker>
          </MapContainer>
        </div>
      </div>
    </div>
  );
}