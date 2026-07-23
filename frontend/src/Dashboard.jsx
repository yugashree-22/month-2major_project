import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, User, Settings, MessageSquare, Edit, Lightbulb, Activity, ArrowRight, Droplets, Flame, HeartPulse, Moon, PlayCircle, Plus } from 'lucide-react';
import './index.css';

const dashboardImages = [
  'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1548839140-29a749e1bc4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1541480601022-2308c0f01587?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1508672019048-805c876b67e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
];

// Goals
const GOALS = {
  water: 3.0,
  steps: 10000,
  calories: 2500,
  distance: 5.0,
  sleep: 8.0,
  exercise: 30
};

function Dashboard({ onLogout }) {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const username = localStorage.getItem('sleepAppUsername') || 'Guest';

  // Health Metrics State
  const [metrics, setMetrics] = useState(() => {
    const saved = localStorage.getItem('dailyHealthMetrics');
    if (saved) return JSON.parse(saved);
    return {
      water: 0,
      steps: 0,
      calories: 0,
      distance: 0,
      sleep: 0,
      exercise: 0,
      heartRate: 72
    };
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tempMetrics, setTempMetrics] = useState(metrics);

  useEffect(() => {
    localStorage.setItem('dailyHealthMetrics', JSON.stringify(metrics));
  }, [metrics]);

  // Slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % dashboardImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleUpdateMetrics = (e) => {
    e.preventDefault();
    setMetrics(tempMetrics);
    setIsModalOpen(false);
  };

  const handleReset = () => {
    const resetValues = {
      water: 0, steps: 0, calories: 0, distance: 0, sleep: 0, exercise: 0, heartRate: 72
    };
    setMetrics(resetValues);
    setTempMetrics(resetValues);
  };

  const calcProgress = (current, goal) => Math.min(100, Math.round((current / goal) * 100)) || 0;

  const waterProgress = calcProgress(metrics.water, GOALS.water);
  const stepsProgress = calcProgress(metrics.steps, GOALS.steps);
  const caloriesProgress = calcProgress(metrics.calories, GOALS.calories);
  const sleepProgress = calcProgress(metrics.sleep, GOALS.sleep);
  const distanceProgress = calcProgress(metrics.distance, GOALS.distance);
  const exerciseProgress = calcProgress(metrics.exercise, GOALS.exercise);

  const avgProgress = Math.round((waterProgress + stepsProgress + caloriesProgress + sleepProgress + distanceProgress + exerciseProgress) / 6);
  
  let motivationalMessage = "Let's get started on your daily goals!";
  if (avgProgress > 80) motivationalMessage = `Amazing work! You're ${avgProgress}% toward crushing all your daily goals!`;
  else if (avgProgress > 50) motivationalMessage = `Great job! You're ${avgProgress}% there. Keep it up!`;
  else if (avgProgress > 20) motivationalMessage = `You're making steady progress. Keep moving!`;

  return (
    <div className="dashboard-page fade-in" style={{ width: '100%', minHeight: '100vh', paddingBottom: '60px', paddingTop: '40px' }}>
      <div className="banner-slider" style={{ width: '90%', height: '250px', margin: '0 auto', borderRadius: '24px', overflow: 'hidden', position: 'relative', boxShadow: 'var(--glass-shadow)' }}>
        {dashboardImages.map((img, index) => (
          <img key={index} src={img} alt="Wellness" style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: index === currentSlide ? 1 : 0, transition: 'opacity 1s ease-in-out' }} />
        ))}
        <div style={{ position: 'absolute', bottom: '30px', left: '40px', zIndex: 10, background: 'rgba(0,0,0,0.6)', padding: '20px', borderRadius: '16px', backdropFilter: 'blur(8px)' }}>
          <h2 style={{ color: 'white', margin: 0, fontSize: '1.8rem' }}>Welcome back, {username}!</h2>
          <p style={{ color: '#e2e8f0', margin: '8px 0 0 0', fontSize: '1rem' }}>{motivationalMessage}</p>
        </div>
      </div>

      <div style={{ width: '90%', margin: '40px auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
          <h2 style={{ margin: 0, fontSize: '1.8rem' }}>Daily Health Tracker</h2>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn btn-secondary" onClick={() => { setTempMetrics(metrics); setIsModalOpen(true); }} style={{ padding: '12px 24px', borderRadius: '50px', display: 'flex', gap: '8px', alignItems: 'center', marginTop: 0 }}>
              <Edit size={20} /> Log Data
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/predict')} style={{ padding: '12px 24px', borderRadius: '50px', display: 'flex', gap: '8px', alignItems: 'center', marginTop: 0 }}>
              <PlayCircle size={20} /> Predict Sleep
            </button>
          </div>
        </div>

        {/* Smartwatch Widgets Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          
          <div className="feature-card interactive-card" onClick={() => { setTempMetrics(metrics); setIsModalOpen(true); }} style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: `conic-gradient(var(--accent) 0%, var(--accent) ${waterProgress}%, rgba(255,255,255,0.1) ${waterProgress}%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px', transition: 'background 0.5s ease' }}>
              <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'var(--card-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Droplets size={32} color="var(--accent)" />
              </div>
            </div>
            <h3 style={{ fontSize: '1.1rem', margin: '0 0 8px 0', opacity: 0.9 }}>Water Intake</h3>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-main)' }}>{metrics.water} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ {GOALS.water} L</span></div>
          </div>

          <div className="feature-card interactive-card" onClick={() => { setTempMetrics(metrics); setIsModalOpen(true); }} style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: `conic-gradient(var(--success) 0%, var(--success) ${stepsProgress}%, rgba(255,255,255,0.1) ${stepsProgress}%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px', transition: 'background 0.5s ease' }}>
              <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'var(--card-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Activity size={32} color="var(--success)" />
              </div>
            </div>
            <h3 style={{ fontSize: '1.1rem', margin: '0 0 8px 0', opacity: 0.9 }}>Steps</h3>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-main)' }}>{metrics.steps.toLocaleString()} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ {GOALS.steps.toLocaleString()}</span></div>
          </div>

          <div className="feature-card interactive-card" onClick={() => { setTempMetrics(metrics); setIsModalOpen(true); }} style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <Flame size={32} color="var(--warning)" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '1.1rem', margin: '0 0 8px 0', opacity: 0.9 }}>Calories</h3>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-main)' }}>{metrics.calories} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ {GOALS.calories} kcal</span></div>
            <div style={{ width: '100%', background: 'rgba(255,255,255,0.1)', height: '6px', borderRadius: '3px', marginTop: '12px', overflow: 'hidden' }}>
              <div style={{ width: `${caloriesProgress}%`, background: 'var(--warning)', height: '100%', borderRadius: '3px', transition: 'width 0.5s ease' }}></div>
            </div>
          </div>

          <div className="feature-card interactive-card" onClick={() => { setTempMetrics(metrics); setIsModalOpen(true); }} style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <ArrowRight size={32} color="#0ea5e9" style={{ marginBottom: '12px', transform: 'rotate(-45deg)' }} />
            <h3 style={{ fontSize: '1.1rem', margin: '0 0 8px 0', opacity: 0.9 }}>Distance</h3>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-main)' }}>{metrics.distance} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ {GOALS.distance} km</span></div>
            <div style={{ width: '100%', background: 'rgba(255,255,255,0.1)', height: '6px', borderRadius: '3px', marginTop: '12px', overflow: 'hidden' }}>
              <div style={{ width: `${distanceProgress}%`, background: '#0ea5e9', height: '100%', borderRadius: '3px', transition: 'width 0.5s ease' }}></div>
            </div>
          </div>

          <div className="feature-card interactive-card" onClick={() => { setTempMetrics(metrics); setIsModalOpen(true); }} style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', cursor: 'pointer' }}>
            <HeartPulse size={32} color="var(--danger)" style={{ marginBottom: '12px', animation: 'pulse 1s infinite' }} />
            <h3 style={{ fontSize: '1.1rem', margin: '0 0 8px 0', opacity: 0.9 }}>Heart Rate</h3>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--text-main)' }}>{metrics.heartRate} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>BPM</span></div>
            <div style={{ marginTop: '8px', fontSize: '0.85rem', color: 'var(--success)' }}>Resting: ~64 BPM</div>
          </div>

        </div>

        {/* Daily Progress Chart */}
        <h2 style={{ fontSize: '1.5rem', marginBottom: '20px', color: 'var(--text-main)' }}>Today's Activity Chart</h2>
        <div className="app-container fade-up" style={{ padding: '30px', marginBottom: '40px', maxWidth: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', height: '200px', paddingBottom: '30px', borderBottom: '1px solid var(--glass-border)', position: 'relative' }}>
            
            {/* Chart Bars */}
            {[
              { label: 'Steps', value: stepsProgress, color: 'var(--success)' },
              { label: 'Water', value: waterProgress, color: 'var(--accent)' },
              { label: 'Distance', value: distanceProgress, color: '#0ea5e9' },
              { label: 'Exercise', value: exerciseProgress, color: 'var(--danger)' },
              { label: 'Sleep', value: sleepProgress, color: 'var(--primary)' }
            ].map((bar, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '60px' }}>
                <div style={{ position: 'absolute', bottom: '0', fontSize: '0.9rem', color: 'var(--text-muted)', transform: 'translateY(25px)' }}>{bar.label}</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: '8px', opacity: bar.value > 0 ? 1 : 0, transition: 'opacity 0.3s' }}>{bar.value}%</div>
                <div style={{ 
                  width: '100%', 
                  height: `${Math.max(bar.value, 2)}%`, 
                  background: `linear-gradient(to top, ${bar.color}, transparent)`, 
                  borderRadius: '6px 6px 0 0',
                  borderTop: `2px solid ${bar.color}`,
                  transition: 'height 1s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: `0 0 10px ${bar.color}40`
                }}></div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal for Data Entry */}
        {isModalOpen && (
          <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(5px)' }}>
            <div className="app-container fade-up" style={{ maxWidth: '600px', width: '90%', maxHeight: '90vh', overflowY: 'auto', padding: '30px', position: 'relative' }}>
              <button className="icon-btn" style={{ position: 'absolute', top: 20, right: 20 }} onClick={() => setIsModalOpen(false)}>✖</button>
              <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Log Daily Health</h2>
              
              <form onSubmit={handleUpdateMetrics} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label>Water Intake (Liters)</label>
                  <input type="number" step="0.1" value={tempMetrics.water} onChange={(e) => setTempMetrics({...tempMetrics, water: parseFloat(e.target.value) || 0})} className="form-control" />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label>Daily Steps</label>
                  <input type="number" value={tempMetrics.steps} onChange={(e) => setTempMetrics({...tempMetrics, steps: parseInt(e.target.value) || 0})} className="form-control" />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label>Walking Distance (km)</label>
                  <input type="number" step="0.1" value={tempMetrics.distance} onChange={(e) => setTempMetrics({...tempMetrics, distance: parseFloat(e.target.value) || 0})} className="form-control" />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label>Calories Burned (kcal)</label>
                  <input type="number" value={tempMetrics.calories} onChange={(e) => setTempMetrics({...tempMetrics, calories: parseInt(e.target.value) || 0})} className="form-control" />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label>Exercise Duration (mins)</label>
                  <input type="number" value={tempMetrics.exercise} onChange={(e) => setTempMetrics({...tempMetrics, exercise: parseInt(e.target.value) || 0})} className="form-control" />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label>Sleep Duration (hrs)</label>
                  <input type="number" step="0.5" value={tempMetrics.sleep} onChange={(e) => setTempMetrics({...tempMetrics, sleep: parseFloat(e.target.value) || 0})} className="form-control" />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label>Heart Rate (BPM)</label>
                  <input type="number" value={tempMetrics.heartRate} onChange={(e) => setTempMetrics({...tempMetrics, heartRate: parseInt(e.target.value) || 0})} className="form-control" />
                </div>

                <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '16px', marginTop: '20px' }}>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1, marginTop: 0 }}>Save Progress</button>
                  <button type="button" className="btn btn-secondary" onClick={handleReset} style={{ padding: '0 20px', background: 'var(--danger)', color: 'white', border: 'none', marginTop: 0 }}>Reset Today</button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Dashboard;
