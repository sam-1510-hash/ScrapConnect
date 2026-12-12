import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../services/api';

const materials = [
  'Copper', 'Aluminium', 'Steel', 'Plastic', 'E-waste', 'Paper', 'Glass', 'Battery', 'Other',
];

const initialForm = {
  material: '',
  description: '',
  estimatedWeight: '',
  estimatedPrice: '',
  line1: '',
  city: '',
  pincode: '',
  scheduledPickupAt: '', // ✅ Added
};

export default function UploadScrapModal({ onClose, onSuccess }) {
  const [form, setForm] = useState(initialForm);
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { toast.error('Please select an image'); e.target.value = ''; return; }
    if (file.size > 5 * 1024 * 1024) { toast.error('Image must be < 5 MB'); e.target.value = ''; return; }
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const removePhoto = () => {
    setPhoto(null);
    setPhotoPreview('');
    const input = document.getElementById('scrapPhoto');
    if (input) input.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.material || !form.estimatedWeight || Number(form.estimatedWeight) <= 0 || !form.city.trim()) {
      toast.error('Please fill material, valid weight, and city');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('material', form.material.toLowerCase());
      formData.append('description', form.description);
      formData.append('estimatedWeight', String(Number(form.estimatedWeight)));
      formData.append('estimatedPrice', String(Number(form.estimatedPrice) || 0));
      formData.append('pickupAddress', JSON.stringify({ line1: form.line1, city: form.city.trim(), pincode: form.pincode }));
      
      // ✅ Append Schedule if chosen
      if (form.scheduledPickupAt) {
        formData.append('scheduledPickupAt', form.scheduledPickupAt);
      }

      if (photo) formData.append('photo', photo);

      await api.post('/scrap-lots', formData);
      toast.success('Scrap lot uploaded successfully!');
      await onSuccess?.();
      onClose?.();
    } catch (err) {
      console.error('Upload error:', err.response?.data || err);
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  // Min date for the date picker (prevents past dates)
  const minDate = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>Upload E-Waste</h2>
            <p>List your scrap and schedule a pickup.</p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} disabled={loading}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group full-width">
              <label htmlFor="material"><i className="fas fa-cubes"></i> Material type</label>
              <select id="material" name="material" value={form.material} onChange={handleChange} required>
                <option value="">Select material</option>
                {materials.map((material) => (
                  <option key={material} value={material}>{material}</option>
                ))}
              </select>
            </div>

            <div className="form-group full-width">
              <label htmlFor="description"><i className="fas fa-align-left"></i> Description</label>
              <input id="description" type="text" name="description" value={form.description} onChange={handleChange} placeholder="e.g. Old laptop batteries and cables" />
            </div>

            <div className="form-group">
              <label htmlFor="estimatedWeight"><i className="fas fa-weight-scale"></i> Estimated weight (kg)</label>
              <input id="estimatedWeight" type="number" name="estimatedWeight" value={form.estimatedWeight} onChange={handleChange} placeholder="e.g. 12.5" step="0.1" min="0.1" required />
            </div>

            <div className="form-group">
              <label htmlFor="estimatedPrice"><i className="fas fa-rupee-sign"></i> Expected price (₹)</label>
              <input id="estimatedPrice" type="number" name="estimatedPrice" value={form.estimatedPrice} onChange={handleChange} placeholder="Optional" min="0" />
            </div>

            {/* ✅ SCHEDULE PICKUP FIELD */}
            <div className="form-group full-width">
              <label htmlFor="scheduledPickupAt"><i className="fas fa-calendar-alt"></i> Schedule Pickup (Optional)</label>
              <input
                id="scheduledPickupAt"
                type="datetime-local"
                name="scheduledPickupAt"
                value={form.scheduledPickupAt}
                onChange={handleChange}
                min={minDate}
              />
              <small className="field-hint"><i className="fas fa-info-circle"></i> Leave blank for immediate pickup, or pick a future date/time.</small>
            </div>

            <div className="form-group full-width">
              <label htmlFor="line1"><i className="fas fa-location-dot"></i> Pickup address</label>
              <input id="line1" type="text" name="line1" value={form.line1} onChange={handleChange} placeholder="House / Street / Area" />
            </div>

            <div className="form-group">
              <label htmlFor="city"><i className="fas fa-city"></i> City</label>
              <input id="city" type="text" name="city" value={form.city} onChange={handleChange} placeholder="e.g. Mumbai" required />
            </div>

            <div className="form-group">
              <label htmlFor="pincode"><i className="fas fa-mail-bulk"></i> Pincode</label>
              <input id="pincode" type="text" name="pincode" value={form.pincode} onChange={handleChange} placeholder="e.g. 400001" />
            </div>

            <div className="form-group full-width">
              <label htmlFor="scrapPhoto"><i className="fas fa-camera"></i> Upload Scrap Photo</label>
              <input id="scrapPhoto" type="file" accept="image/*" onChange={handlePhotoChange} disabled={loading} />
              {photoPreview && (
                <div style={{ marginTop: 12 }}>
                  <img src={photoPreview} alt="Scrap preview" style={{ width: '100%', maxWidth: 300, height: 200, objectFit: 'cover', borderRadius: 10 }} />
                  <button type="button" className="btn-sm btn-sm-secondary" onClick={removePhoto} disabled={loading}>Remove Photo</button>
                </div>
              )}
              <small>Choose a photo up to 5 MB.</small>
            </div>
          </div>

          <button type="submit" className="btn-submit" style={{ marginTop: 24 }} disabled={loading}>
            <i className="fas fa-cloud-upload-alt"></i> {loading ? 'Uploading...' : 'Upload Scrap Lot'}
          </button>
        </form>
      </div>
    </div>
  );
}