import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useState } from 'react';
import L from 'leaflet';
import api from '../../services/api';
import toast from 'react-hot-toast';

// Fix for default Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function NearbyMap() {
  const [kabadiwalas, setKabadiwalas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Pune center
  const userLocation = [18.5204, 73.8567]; 

  useEffect(() => {
    const fetchKabadiwalas = async () => {
      try {
        const { data } = await api.get('/auth/kabadiwalas');
        
        // Filter only those who have a valid location saved
        const validKabadiwalas = (data || []).filter(
          (k) => k.location && k.location.lat && k.location.lng
        );
        
        setKabadiwalas(validKabadiwalas);
      } catch (err) {
        console.error("Failed to load map data:", err);
        setError("Could not load nearby Kabadiwalas.");
        toast.error('Failed to load nearby Kabadiwalas');
      } finally {
        setLoading(false);
      }
    };
    fetchKabadiwalas();
  }, []);

  const handleRequestPickup = async (kabadiwalaId) => {
    try {
      await api.post('/scrap-lots/request-pickup', {
        kabadiwalaId,
        lat: userLocation[0],
        lng: userLocation[1]
      });
      toast.success('Pickup request sent successfully!');
    } catch (err) {
      toast.error('Failed to send request');
    }
  };

  if (loading) return <div className="dashboard-loading"><div className="spinner"></div></div>;
  if (error) return <div style={{ padding: '20px', color: 'red' }}>{error}</div>;

  return (
    <div className="nearby-map-container" style={{ height: '500px', width: '100%', borderRadius: '24px', overflow: 'hidden', border: '2px solid var(--border-light)', position: 'relative' }}>
      
      {kabadiwalas.length === 0 && (
        <div style={{ position: 'absolute', top: 10, left: 10, zIndex: 1000, background: 'white', padding: '10px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <p style={{ margin: 0, fontSize: '0.9rem', color: '#666' }}>No Kabadiwalas found with saved locations.</p>
        </div>
      )}

      <MapContainer center={userLocation} zoom={13} style={{ height: '100%', width: '100%', zIndex: 1 }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        
        <Circle center={userLocation} radius={500} pathOptions={{ color: '#0ea5e9', fillColor: '#0ea5e9', fillOpacity: 0.2 }} />
        <Marker position={userLocation}>
          <Popup><strong>Your Location</strong></Popup>
        </Marker>

        {kabadiwalas.map((k) => (
          <Marker key={k._id} position={[k.location.lat, k.location.lng]}>
            <Popup>
              <div style={{ textAlign: 'center' }}>
                <strong style={{ color: '#0f6e4a', fontSize: '1rem' }}>{k.fullName}</strong><br/>
                <button 
                  className="btn-sm btn-sm-primary" 
                  style={{ marginTop: '8px', width: '100%' }}
                  onClick={() => handleRequestPickup(k._id)}
                >
                  Request Pickup
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}