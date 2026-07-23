import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, CheckSquare } from 'lucide-react';

function DailyHabits() {
  const navigate = useNavigate();
  const location = useLocation();
  const prediction = location.state?.prediction || 'Average';

  return (
    <div className="app-wrapper fade-in" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="app-container" style={{ maxWidth: '1000px' }}>
        

        <div className="header" style={{ marginBottom: '40px' }}>
          <Calendar size={48} color="var(--primary)" style={{ marginBottom: '16px' }} />
          <h1>Your Personalized Daily Habits</h1>
          <p>Adapted for your current sleep quality: <strong>{prediction}</strong></p>
        </div>

        <div style={{ background: 'var(--glass-bg)', padding: '40px', borderRadius: '16px', border: '1px solid var(--glass-border)', textAlign: 'left' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', color: 'var(--primary)' }}>
            <Clock size={28} /> The Ideal Schedule
          </h2>
          
          <div style={{ display: 'grid', gap: '20px' }}>
            <div style={{ padding: '20px', borderLeft: '4px solid var(--accent)', background: 'rgba(0,0,0,0.05)', borderRadius: '0 8px 8px 0' }}>
              <h3 style={{ margin: '0 0 8px 0' }}>☀️ Morning (7:00 AM - 9:00 AM)</h3>
              <p style={{ margin: 0 }}><strong>Hydration:</strong> Drink 500ml of water immediately upon waking.<br/>
              <strong>Sunlight:</strong> Get 15-20 minutes of direct sunlight to stop Melatonin production and start your circadian clock.<br/>
              <strong>Exercise:</strong> Light cardio or a 30-minute walk.</p>
            </div>

            <div style={{ padding: '20px', borderLeft: '4px solid var(--warning)', background: 'rgba(0,0,0,0.05)', borderRadius: '0 8px 8px 0' }}>
              <h3 style={{ margin: '0 0 8px 0' }}>☕ Afternoon (12:00 PM - 2:00 PM)</h3>
              <p style={{ margin: 0 }}><strong>Caffeine Cutoff:</strong> Consume your last coffee by 2:00 PM (caffeine has a quarter-life of 12 hours).<br/>
              <strong>Nutrition:</strong> Eat a balanced lunch avoiding heavy carbs that cause crashes.</p>
            </div>

            <div style={{ padding: '20px', borderLeft: '4px solid var(--primary)', background: 'rgba(0,0,0,0.05)', borderRadius: '0 8px 8px 0' }}>
              <h3 style={{ margin: '0 0 8px 0' }}>🌙 Evening (8:00 PM - 10:00 PM)</h3>
              <p style={{ margin: 0 }}><strong>Digital Sunset:</strong> Turn off all blue-light emitting screens 1 hour before bed.<br/>
              <strong>Environment:</strong> Drop the room temperature to 65°F (18°C).<br/>
              <strong>Routine:</strong> 15 minutes of reading or meditation.</p>
            </div>
          </div>
          
          {prediction === 'Poor' && (
            <div style={{ marginTop: '30px', padding: '20px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--danger)', borderRadius: '8px' }}>
              <h3 style={{ color: 'var(--danger)', margin: '0 0 10px 0' }}><CheckSquare size={20} style={{ verticalAlign: 'middle' }}/> Strict Recovery Mode</h3>
              <p style={{ margin: 0 }}>Because your sleep is rated Poor, strictly adhere to the Caffeine Cutoff and Digital Sunset protocols tonight. Do not exercise heavily within 3 hours of bedtime.</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default DailyHabits;
