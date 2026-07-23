import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Brain, Heart, Wind, Sparkles } from 'lucide-react';

function PositiveMindset() {
  const navigate = useNavigate();

  return (
    <div className="app-wrapper fade-in" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="app-container" style={{ maxWidth: '1000px' }}>
        

        <div className="header" style={{ marginBottom: '40px' }}>
          <Brain size={48} color="var(--primary)" style={{ marginBottom: '16px' }} />
          <h1>Positive Mindset & Stress Relief</h1>
          <p>Mental wellness strategies to lower cortisol before sleep</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          
          <div className="feature-card" style={{ padding: '30px', textAlign: 'left' }}>
            <Wind size={32} color="var(--primary)" style={{ marginBottom: '16px' }} />
            <h3>4-7-8 Breathing Technique</h3>
            <p style={{ marginTop: '12px', lineHeight: '1.6' }}>
              A powerful method to act as a natural tranquilizer for your nervous system:
            </p>
            <ol style={{ marginTop: '12px', paddingLeft: '20px', lineHeight: '1.6' }}>
              <li>Inhale quietly through your nose for <strong>4 seconds</strong>.</li>
              <li>Hold your breath for <strong>7 seconds</strong>.</li>
              <li>Exhale completely through your mouth for <strong>8 seconds</strong>.</li>
            </ol>
            <p style={{ marginTop: '12px' }}>Repeat 4 times before sleeping.</p>
          </div>

          <div className="feature-card" style={{ padding: '30px', textAlign: 'left' }}>
            <Heart size={32} color="var(--danger)" style={{ marginBottom: '16px' }} />
            <h3>Gratitude Journaling</h3>
            <p style={{ marginTop: '12px', lineHeight: '1.6' }}>
              Keep a notebook by your bed. Write down 3 positive things that happened today. This shifts your brain away from anxious rumination and lowers cortisol, paving the way for deep sleep.
            </p>
          </div>

          <div className="feature-card" style={{ padding: '30px', textAlign: 'left' }}>
            <Sparkles size={32} color="var(--warning)" style={{ marginBottom: '16px' }} />
            <h3>Progressive Muscle Relaxation</h3>
            <p style={{ marginTop: '12px', lineHeight: '1.6' }}>
              While lying in bed, tense a muscle group (like your toes) for 5 seconds, then completely relax them for 10 seconds. Move slowly up your body to your head. This physically forces the body to release stored tension.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default PositiveMindset;
