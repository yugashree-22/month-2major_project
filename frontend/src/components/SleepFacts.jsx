import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Info, Moon, ShieldAlert, Activity } from 'lucide-react';

function SleepFacts() {
  const navigate = useNavigate();

  return (
    <div className="app-wrapper fade-in" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="app-container" style={{ maxWidth: '1000px' }}>
        

        <div className="header" style={{ marginBottom: '40px' }}>
          <Info size={48} color="var(--primary)" style={{ marginBottom: '16px' }} />
          <h1>Scientific Sleep Facts</h1>
          <p>Myths, truths, and statistics about your nightly rest</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          
          <div className="feature-card" style={{ padding: '30px', textAlign: 'left' }}>
            <Moon size={32} color="var(--primary)" style={{ marginBottom: '16px' }} />
            <h3>The Stages of Sleep</h3>
            <p style={{ marginTop: '12px', lineHeight: '1.6' }}>
              <strong>Deep Sleep (N3):</strong> This is when your body physically repairs itself. Tissue grows, bone builds, and the immune system strengthens. Without it, you feel physically exhausted.<br/><br/>
              <strong>REM Sleep:</strong> This is when your brain processes emotions and solidifies memories. Without it, you suffer from brain fog and emotional instability.
            </p>
          </div>

          <div className="feature-card" style={{ padding: '30px', textAlign: 'left' }}>
            <ShieldAlert size={32} color="var(--danger)" style={{ marginBottom: '16px' }} />
            <h3>Common Myths Busted</h3>
            <ul style={{ marginTop: '12px', lineHeight: '1.6', paddingLeft: '20px' }}>
              <li><strong>Myth:</strong> Your brain shuts down during sleep.<br/><strong>Truth:</strong> Your brain is highly active, performing a "wash" cycle to clear toxic proteins linked to Alzheimer's.</li>
              <li><strong>Myth:</strong> You can "catch up" on sleep during the weekend.<br/><strong>Truth:</strong> Sleep debt cannot be fully recovered in 2 days. It permanently damages cellular structures.</li>
            </ul>
          </div>

          <div className="feature-card" style={{ padding: '30px', textAlign: 'left', gridColumn: '1 / -1' }}>
            <Activity size={32} color="var(--accent)" style={{ marginBottom: '16px' }} />
            <h3>Crazy Health Statistics</h3>
            <ul style={{ marginTop: '12px', lineHeight: '1.6', paddingLeft: '20px' }}>
              <li>Humans are the ONLY mammals that willingly delay sleep.</li>
              <li>Men who sleep 5 hours a night have significantly smaller testicles than those who sleep 7 hours or more.</li>
              <li>Just one night of 4-5 hours of sleep sweeps away 70% of the natural killer cells in your immune system.</li>
              <li>Daylight saving time transitions prove that losing just 1 hour of sleep results in a 24% spike in heart attacks the following day.</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}

export default SleepFacts;
