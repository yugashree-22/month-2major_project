import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BrainCircuit, HeartPulse, ShieldCheck, Zap } from 'lucide-react';

function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="app-wrapper fade-in" style={{ alignItems: 'flex-start', paddingTop: '40px' }}>
      <div className="app-container" style={{ maxWidth: '900px' }}>
        

        <div className="header">
          <h1>About Sleep Quality Predictor</h1>
          <p>Your AI-powered companion for better sleep and healthier living</p>
        </div>

        <div className="content-section" style={{ lineHeight: '1.8', color: 'var(--text-muted)' }}>
          <h2 style={{ color: 'var(--text-main)', marginTop: '30px' }}>What is the Sleep Quality Predictor?</h2>
          <p>
            The Sleep Quality Predictor is a modern healthcare web application designed to help you understand, track, and improve your daily sleep habits. By analyzing your lifestyle choices—such as daily exercise, screen time, caffeine intake, and stress levels—our platform provides personalized insights into your sleep quality.
          </p>

          <h2 style={{ color: 'var(--text-main)', marginTop: '30px' }}>Why This Application Was Developed</h2>
          <p>
            In today's fast-paced world, sleep is often the first sacrifice made for productivity. However, poor sleep is linked to numerous health issues, including decreased cognitive function, weakened immune response, and elevated stress. This application was developed to bridge the gap between complex sleep science and actionable daily habits, making it easy for anyone to take control of their rest.
          </p>

          <h2 style={{ color: 'var(--text-main)', marginTop: '30px' }}>How You Benefit</h2>
          <p>
            By regularly monitoring your habits, you can identify patterns that disrupt your rest. The app provides tailored recommendations—ranging from dietary adjustments to specific screen-time limits—helping you optimize your routine for deeper, more restorative sleep.
          </p>

          <h2 style={{ color: 'var(--text-main)', marginTop: '30px' }}>AI-Powered Features</h2>
          <div className="features-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
            <div className="feature-card" style={{ padding: '20px' }}>
              <BrainCircuit size={32} color="var(--primary)" style={{ marginBottom: '10px' }} />
              <h3>Smart Predictions</h3>
              <p style={{ fontSize: '0.9rem' }}>Our Machine Learning model analyzes your daily inputs to accurately predict your sleep quality (Poor, Average, Good, or Excellent).</p>
            </div>
            <div className="feature-card" style={{ padding: '20px' }}>
              <Zap size={32} color="var(--primary)" style={{ marginBottom: '10px' }} />
              <h3>Dynamic Recommendations</h3>
              <p style={{ fontSize: '0.9rem' }}>Receive instant, personalized feedback based on exactly what you inputted. High stress? We'll recommend mindfulness techniques.</p>
            </div>
            <div className="feature-card" style={{ padding: '20px' }}>
              <HeartPulse size={32} color="var(--primary)" style={{ marginBottom: '10px' }} />
              <h3>Holistic Health Focus</h3>
              <p style={{ fontSize: '0.9rem' }}>We don't just look at hours slept; we analyze diet, junk food, and exercise to give a complete health picture.</p>
            </div>
            <div className="feature-card" style={{ padding: '20px' }}>
              <ShieldCheck size={32} color="var(--primary)" style={{ marginBottom: '10px' }} />
              <h3>Privacy First</h3>
              <p style={{ fontSize: '0.9rem' }}>Your health data is securely processed to generate insights and is never shared with third-party advertisers.</p>
            </div>
          </div>

          <h2 style={{ color: 'var(--text-main)', marginTop: '40px' }}>The Importance of Healthy Sleep Habits</h2>
          <p>
            Quality sleep is the foundation of good health. It allows your body to repair cells, clear toxins from the brain, process memories, and regulate emotions. Maintaining a consistent sleep schedule and practicing good sleep hygiene (like avoiding late-night caffeine and screens) can dramatically improve your overall quality of life.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
