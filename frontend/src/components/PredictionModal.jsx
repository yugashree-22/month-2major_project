import { useState } from 'react';

function PredictionModal({ onClose, onComplete }) {
  const [formData, setFormData] = useState({
    age: '',
    sleep_duration: '',
    physical_activity: '',
    stress_level: '',
    bmi_category: '',
    heart_rate: '',
    daily_steps: '',
    caffeine_intake: '',
    screen_time: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Convert strings to numbers where appropriate
    const payload = {
      age: parseFloat(formData.age) || 25,
      sleep_duration: parseFloat(formData.sleep_duration) || 0,
      physical_activity: parseFloat(formData.physical_activity) || 0,
      stress_level: parseFloat(formData.stress_level) || 5,
      bmi_category: parseInt(formData.bmi_category) || 0,
      heart_rate: parseFloat(formData.heart_rate) || 70,
      daily_steps: parseFloat(formData.daily_steps) || 5000,
      caffeine_intake: parseInt(formData.caffeine_intake) || 0,
      screen_time: parseFloat(formData.screen_time) || 0
    };

    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      
      if (data.error) {
        alert("Backend Error: " + data.error + "\n\nPlease ensure train_model.py has been run.");
        return;
      }
      
      onComplete({ ...data, inputData: formData });
    } catch (error) {
      console.error('Error predicting:', error);
      alert('Failed to connect to backend. Please ensure uvicorn is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content scale-in" onClick={e => e.stopPropagation()} style={{ maxWidth: '700px', width: '95%' }}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h2 style={{ marginBottom: '24px', textAlign: 'center' }}>Predict My Sleep Quality</h2>
        
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          
          <div className="form-group">
            <label>Age</label>
            <input type="number" name="age" value={formData.age} onChange={handleChange} className="form-control" placeholder="Example: 28" required />
          </div>

          <div className="form-group">
            <label>Average Sleep Duration (hrs)</label>
            <input type="number" name="sleep_duration" value={formData.sleep_duration} onChange={handleChange} className="form-control" placeholder="Example: 7" step="0.1" required />
          </div>
          
          <div className="form-group">
            <label>Physical Activity (mins/day)</label>
            <input type="number" name="physical_activity" value={formData.physical_activity} onChange={handleChange} className="form-control" placeholder="Example: 45" required />
          </div>

          <div className="form-group">
            <label>Stress Level (0-10)</label>
            <input type="number" name="stress_level" value={formData.stress_level} onChange={handleChange} className="form-control" placeholder="Example: 5" min="0" max="10" step="0.1" required />
          </div>

          <div className="form-group">
            <label>BMI Category</label>
            <select name="bmi_category" value={formData.bmi_category} onChange={handleChange} className="form-control custom-select" required>
              <option value="" disabled hidden>Select BMI</option>
              <option value="0">Normal</option>
              <option value="1">Overweight</option>
              <option value="2">Obese</option>
            </select>
          </div>

          <div className="form-group">
            <label>Resting Heart Rate (BPM)</label>
            <input type="number" name="heart_rate" value={formData.heart_rate} onChange={handleChange} className="form-control" placeholder="Example: 72" required />
          </div>

          <div className="form-group">
            <label>Daily Steps</label>
            <input type="number" name="daily_steps" value={formData.daily_steps} onChange={handleChange} className="form-control" placeholder="Example: 8000" required />
          </div>

          <div className="form-group">
            <label>Daily Caffeine Intake</label>
            <select name="caffeine_intake" value={formData.caffeine_intake} onChange={handleChange} className="form-control custom-select" required>
              <option value="" disabled hidden>Select Intake</option>
              <option value="0">None</option>
              <option value="1">Low (1 cup)</option>
              <option value="2">Moderate (2 cups)</option>
              <option value="3">High (3+ cups)</option>
            </select>
          </div>

          <div className="form-group">
            <label>Screen Time Before Bed (mins)</label>
            <input type="number" name="screen_time" value={formData.screen_time} onChange={handleChange} className="form-control" placeholder="Example: 120" required />
          </div>

          <div style={{ gridColumn: '1 / -1', marginTop: '20px' }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Analyzing Data...' : 'Predict Sleep Quality'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default PredictionModal;
