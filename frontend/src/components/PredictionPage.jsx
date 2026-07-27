import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, PlayCircle } from 'lucide-react';

function PredictionPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    sleep_duration: '',
    exercise_duration: '',
    screen_time: '',
    stress_level: '',
    caffeine_intake: '',
    mood: '',
    sleep_interruptions: '',
    fruit_intake: '',
    junk_food: '',
    age: '',
    bedtime: '',
    wakeup_time: ''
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

    // Convert necessary strings to numbers
    const payload = {
      age: parseFloat(formData.age) || 25,
      sleep_duration: parseFloat(formData.sleep_duration) || 0,
      physical_activity: parseFloat(formData.exercise_duration) || 0,
      stress_level: parseFloat(formData.stress_level) || 5,
      bmi_category: 0, // Added to fix backend schema mismatch
      heart_rate: 70, // Added to fix backend schema mismatch
      daily_steps: 5000, // Added to fix backend schema mismatch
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

      // Navigate to results page with data
      navigate('/results', { state: { result: { ...data, inputData: formData } } });
    } catch (error) {
      console.error('Error predicting:', error);
      alert('Failed to connect to backend. Please ensure uvicorn is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-wrapper fade-in" style={{ padding: '60px 20px', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div className="app-container" style={{ width: '100%', maxWidth: '1000px', padding: '40px' }}>


        <div className="header" style={{ marginBottom: '40px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--primary)' }}>Predict My Sleep Schedule</h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
            Fill in your daily habits to get an AI-powered analysis of your sleep quality and a personalized health plan.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Section 1: Core Metrics */}
          <h3 style={{ color: 'var(--text-main)', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px', marginBottom: '20px' }}>Core Metrics</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '40px' }}>
            <div className="form-group">
              <label>Average Sleep Duration (hrs)</label>
              <input type="number" name="sleep_duration" value={formData.sleep_duration} onChange={handleChange} className="form-control" placeholder="Example: 7 hours" step="0.5" required />
            </div>

            <div className="form-group">
              <label>Bedtime</label>
              <input type="time" name="bedtime" value={formData.bedtime} onChange={handleChange} className="form-control" required />
            </div>

            <div className="form-group">
              <label>Wake-up Time</label>
              <input type="time" name="wakeup_time" value={formData.wakeup_time} onChange={handleChange} className="form-control" required />
            </div>

            <div className="form-group">
              <label>Daily Exercise (mins)</label>
              <input type="number" name="exercise_duration" value={formData.exercise_duration} onChange={handleChange} className="form-control" placeholder="Example: 30 minutes" required />
            </div>

            <div className="form-group">
              <label>Screen Time Before Sleep (mins)</label>
              <input type="number" name="screen_time" value={formData.screen_time} onChange={handleChange} className="form-control" placeholder="Example: 120 minutes" required />
            </div>
          </div>

          {/* Section 2: Mental & Emotional */}
          <h3 style={{ color: 'var(--text-main)', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px', marginBottom: '20px' }}>Mental & Emotional State</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '40px' }}>
            <div className="form-group">
              <label>Daily Stress Level: {formData.stress_level || 5}</label>
              <input type="range" name="stress_level" value={formData.stress_level || 5} onChange={handleChange} className="form-control" min="0" max="10" style={{ padding: '0', height: 'auto' }} required />
            </div>

            <div className="form-group">
              <label>Mood Before Sleep</label>
              <select name="mood" value={formData.mood} onChange={handleChange} className="form-control custom-select" required>
                <option value="" disabled hidden>Example: Calm / Happy</option>
                <option value="0">Stressed / Anxious</option>
                <option value="1">Neutral / Indifferent</option>
                <option value="2">Calm / Happy</option>
              </select>
            </div>
          </div>

          {/* Section 3: Diet & Disruptions */}
          <h3 style={{ color: 'var(--text-main)', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px', marginBottom: '20px' }}>Diet & Disruptions</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '40px' }}>
            <div className="form-group">
              <label>Daily Caffeine Intake</label>
              <select name="caffeine_intake" value={formData.caffeine_intake} onChange={handleChange} className="form-control custom-select" required>
                <option value="" disabled hidden>Example: 2 cups (Moderate)</option>
                <option value="0">None</option>
                <option value="1">Low (1 cup)</option>
                <option value="2">Moderate (2 cups)</option>
                <option value="3">High (3+ cups)</option>
              </select>
            </div>

            <div className="form-group">
              <label>Sleep Interruptions</label>
              <select name="sleep_interruptions" value={formData.sleep_interruptions} onChange={handleChange} className="form-control custom-select" required>
                <option value="" disabled hidden>Example: 1 time</option>
                <option value="0">None (Slept through the night)</option>
                <option value="1">1-2 times</option>
                <option value="2">3+ times</option>
              </select>
            </div>

            <div className="form-group">
              <label>Daily Fruit Intake</label>
              <select name="fruit_intake" value={formData.fruit_intake} onChange={handleChange} className="form-control custom-select" required>
                <option value="" disabled hidden>Example: 2 servings</option>
                <option value="0">None</option>
                <option value="1">1 serving</option>
                <option value="2">2+ servings</option>
              </select>
            </div>

            <div className="form-group">
              <label>Junk Food Consumption</label>
              <select name="junk_food" value={formData.junk_food} onChange={handleChange} className="form-control custom-select" required>
                <option value="" disabled hidden>Example: Once per week</option>
                <option value="0">Rarely / Never</option>
                <option value="1">Once a week</option>
                <option value="2">Daily / Multiple times a week</option>
              </select>
            </div>

            <div className="form-group">
              <label>Age</label>
              <input type="number" name="age" value={formData.age} onChange={handleChange} className="form-control" placeholder="Example: 25" min="0" required />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
            <button type="submit" className="btn btn-primary" disabled={loading} style={{ fontSize: '1.2rem', padding: '16px 48px', borderRadius: '50px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              {loading ? 'Analyzing...' : <><PlayCircle size={24} /> Predict Sleep Quality</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PredictionPage;
