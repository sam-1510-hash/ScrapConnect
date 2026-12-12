import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function SchedulePickupModal({ onClose, onSuccess }) {
  const [frequency, setFrequency] = useState('weekly');
  const [date, setDate] = useState('');
  const [material, setMaterial] = useState('Copper');
  const [weight, setWeight] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!date || !weight) {
      toast.error('Please fill date and weight');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('material', material.toLowerCase());
      formData.append('estimatedWeight', weight);
      formData.append('description', `Recurring ${frequency} pickup`);
      formData.append('scheduledPickupAt', new Date(date).toISOString());
      
      // ✅ The Backend needs to receive these
      formData.append('isRecurring', 'true');
      formData.append('recurringFrequency', frequency);
      
      // Dummy address for recurring setup
      formData.append('pickupAddress', JSON.stringify({ city: 'My City' })); 

      await api.post('/scrap-lots', formData);
      toast.success(`Recurring ${frequency} pickup scheduled!`);
      onSuccess();
      onClose();
    } catch (err) {
      toast.error('Failed to schedule pickup');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '450px' }}>
        <div className="modal-header">
          <div>
            <h2><i className="fas fa-redo" style={{ color: 'var(--primary)' }}></i> Recurring Pickup</h2>
            <p>Schedule regular scrap pickups automatically.</p>
          </div>
          <button className="modal-close" onClick={onClose}><i className="fas fa-times"></i></button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group" style={{ marginBottom: '16px' }}>
            <label>How often?</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                className={`filter-tab ${frequency === 'weekly' ? 'active' : ''}`}
                style={{ flex: 1 }}
                onClick={() => setFrequency('weekly')}
              >
                Weekly
              </button>
              <button
                type="button"
                className={`filter-tab ${frequency === 'monthly' ? 'active' : ''}`}
                style={{ flex: 1 }}
                onClick={() => setFrequency('monthly')}
              >
                Monthly
              </button>
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: '16px' }}>
            <label>Start Date & Time</label>
            <input
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
            <div className="form-group" style={{ flex: 1 }}>
              <label>Material</label>
              <select value={material} onChange={(e) => setMaterial(e.target.value)}>
                <option value="Copper">Copper</option>
                <option value="Plastic">Plastic</option>
                <option value="E-waste">E-Waste</option>
                <option value="Paper">Paper</option>
                <option value="Steel">Steel</option>
              </select>
            </div>
            <div className="form-group" style={{ flex: 1 }}>
              <label>Approx Weight (kg)</label>
              <input
                type="number"
                placeholder="e.g. 5"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                min="0.1"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? 'Scheduling...' : 'Confirm Schedule'}
          </button>
        </form>
      </div>
    </div>
  );
}