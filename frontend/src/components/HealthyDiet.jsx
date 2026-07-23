import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Apple, Droplet, Coffee, CheckCircle, XCircle } from 'lucide-react';

function HealthyDiet() {
  const navigate = useNavigate();

  return (
    <div className="app-wrapper fade-in" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="app-container" style={{ maxWidth: '1000px' }}>
        

        <div className="header" style={{ marginBottom: '40px' }}>
          <Apple size={48} color="var(--primary)" style={{ marginBottom: '16px' }} />
          <h1>Healthy Diet for Better Sleep</h1>
          <p>Nutrition strategies to boost Melatonin and stabilize Blood Sugar</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '40px' }}>
          <div className="feature-card" style={{ padding: '24px', textAlign: 'left' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--success)' }}><CheckCircle size={20} /> Foods to Eat</h3>
            <ul style={{ marginTop: '16px', lineHeight: '1.8' }}>
              <li><strong>Bananas & Almonds:</strong> High in Magnesium for muscle relaxation.</li>
              <li><strong>Tart Cherries:</strong> A natural source of Melatonin.</li>
              <li><strong>Oats:</strong> Complex carbs that induce drowsiness.</li>
              <li><strong>Chamomile Tea:</strong> Contains Apigenin, an antioxidant that binds to brain receptors to promote sleep.</li>
            </ul>
          </div>

          <div className="feature-card" style={{ padding: '24px', textAlign: 'left' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--danger)' }}><XCircle size={20} /> Foods to Avoid</h3>
            <ul style={{ marginTop: '16px', lineHeight: '1.8' }}>
              <li><strong>Spicy Foods:</strong> Can cause acid reflux and raise core body temperature.</li>
              <li><strong>High-Sugar Snacks:</strong> Spikes blood sugar, causing mid-night awakenings.</li>
              <li><strong>Heavy Meals:</strong> Hard to digest and keeps your metabolism active.</li>
              <li><strong>Alcohol:</strong> May help you fall asleep, but severely destroys REM sleep architecture.</li>
            </ul>
          </div>
        </div>

        <h2 style={{ color: 'var(--primary)', marginBottom: '20px' }}>Hydration Tips</h2>
        <div className="feature-card" style={{ padding: '24px', textAlign: 'left', display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Droplet size={48} color="var(--accent)" />
          <div>
            <p style={{ fontSize: '1.1rem', margin: 0 }}>Stop drinking large amounts of liquids <strong>2 hours before bedtime</strong>. This prevents Nocturia (frequent nighttime urination), which is one of the leading causes of sleep interruption in adults.</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default HealthyDiet;
