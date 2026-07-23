import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Apple, MonitorSmartphone, Brain, Stethoscope, MessageCircle, Info, Sun, Activity, Droplet } from 'lucide-react';
import '../index.css';

function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const resultData = location.state?.result;

  if (!resultData) {
    return (
      <div className="app-wrapper">
        <div className="app-container">
          <h2>No prediction data found.</h2>
          <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>Go to Dashboard</button>
        </div>
      </div>
    );
  }

  const { prediction, detailed_feedback } = resultData;

  const sleepDuration = parseFloat(resultData.inputData?.sleep_duration) || 0;
  
  let finalPrediction = 'Good';
  if (sleepDuration < 4) {
    finalPrediction = 'Poor';
  } else if (sleepDuration >= 4 && sleepDuration < 7) {
    finalPrediction = 'Average';
  } else {
    finalPrediction = 'Good';
  }

  const getQualityColor = () => {
    if (finalPrediction === 'Good') return 'var(--success)';
    if (finalPrediction === 'Average') return 'var(--warning)';
    return 'var(--danger)';
  };

  const suggestions = finalPrediction === 'Poor' ? [
    "Increase your sleep to at least 7–9 hours.",
    "Reduce stress through meditation or relaxation.",
    "Avoid using mobile phones before bedtime.",
    "Reduce caffeine intake in the evening.",
    "Follow a consistent sleep schedule."
  ] : finalPrediction === 'Average' ? [
    "Try to improve your sleep duration to 7–9 hours.",
    "Exercise regularly.",
    "Drink enough water throughout the day.",
    "Maintain a balanced diet.",
    "Sleep and wake up at the same time every day."
  ] : [
    "Continue maintaining your healthy sleep routine.",
    "Keep exercising regularly.",
    "Stay hydrated.",
    "Continue eating a balanced diet.",
    "Maintain your current healthy lifestyle."
  ];

  const [showFeedbackModal, setShowFeedbackModal] = useState(false);

  const interactiveCards = [
    {
      icon: <MessageCircle size={32} color="var(--primary)" />,
      title: "AI Chatbot",
      desc: "Ask personalized questions.",
      route: "/chatbot"
    },
    {
      icon: <Activity size={32} color="var(--primary)" />,
      title: "Personalized Feedback",
      desc: "View your detailed expert feedback.",
      action: () => setShowFeedbackModal(true)
    },
    {
      icon: <Apple size={32} color="var(--primary)" />,
      title: "Healthy Diet",
      desc: "Nutrition guidance for better sleep.",
      route: "/healthy-diet"
    },
    {
      icon: <Brain size={32} color="var(--primary)" />,
      title: "Positive Mindset",
      desc: "Meditation and stress management.",
      route: "/positive-mindset"
    },
    {
      icon: <Sun size={32} color="var(--primary)" />,
      title: "Daily Habits",
      desc: "Your personalized schedule.",
      route: "/daily-habits"
    },
    {
      icon: <Info size={32} color="var(--primary)" />,
      title: "Sleep Facts",
      desc: "Learn about sleep stages.",
      route: "/sleep-facts"
    }
  ];

  return (
    <div className="results-page fade-in" style={{ padding: '20px', minHeight: '100vh', width: '100%', maxWidth: '1400px', margin: '0 auto' }}>
      <button className="icon-btn" style={{ position: 'fixed', top: 20, left: 20, background: 'var(--glass-bg)', zIndex: 100 }} onClick={() => navigate('/dashboard')}>
        <ArrowLeft size={24} />
      </button>

      {/* Result Display Section */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '60px', gap: '24px' }}>
        <div className="app-container fade-up" style={{ padding: '40px', textAlign: 'center', maxWidth: '600px', width: '100%' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>Your Predicted Sleep Quality</h2>
          <div style={{ 
            fontSize: '4rem', 
            fontWeight: 'bold', 
            color: getQualityColor(),
            textShadow: `0 0 20px ${getQualityColor()}40`,
            margin: '20px 0',
            animation: 'pulse 2s infinite'
          }}>
            {finalPrediction}
          </div>
          
          <div style={{ marginTop: '30px', textAlign: 'left', background: 'rgba(255,255,255,0.05)', padding: '24px', borderRadius: '16px' }}>
            <h3 style={{ marginBottom: '16px', color: 'var(--primary)', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>Personalized Suggestions</h3>
            <ul style={{ listStylePosition: 'inside', lineHeight: '1.8', margin: 0, padding: 0, color: 'var(--text-muted)' }}>
              {suggestions.map((item, index) => (
                <li key={index} style={{ marginBottom: '8px' }}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Feature Grid Section */}
      <div style={{ marginTop: '60px', marginBottom: '60px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '40px' }}>Explore Your Personalized Features</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '24px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {interactiveCards.map((card, idx) => (
            <div 
              key={idx} 
              className="feature-card interactive-card fade-up" 
              style={{ animationDelay: `${idx * 0.1}s`, textAlign: 'left', padding: '24px', cursor: 'pointer', transition: 'transform 0.2s', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
              onClick={() => {
                if (card.route) {
                  navigate(card.route, { state: { prediction: prediction } });
                } else if (card.action) {
                  card.action();
                }
              }}
            >
              <div style={{ marginBottom: '16px', background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '50%' }}>{card.icon}</div>
              <h3 style={{ fontSize: '1.3rem', margin: '0 0 12px 0', textAlign: 'center' }}>{card.title}</h3>
              <p style={{ margin: 0, fontSize: '1rem', opacity: 0.8, textAlign: 'center', color: 'var(--text-muted)' }}>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Personalized Feedback Modal */}
      {showFeedbackModal && detailed_feedback && (
        <div className="modal-overlay" onClick={() => setShowFeedbackModal(false)} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(5px)' }}>
          <div className="app-container fade-up" onClick={e => e.stopPropagation()} style={{ maxWidth: '800px', width: '90%', maxHeight: '80vh', overflowY: 'auto', padding: '40px', position: 'relative' }}>
            <button className="icon-btn" style={{ position: 'absolute', top: 20, right: 20 }} onClick={() => setShowFeedbackModal(false)}>
              ✖
            </button>
            <h2 style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '24px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '16px' }}>Personalized Feedback</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
              <div>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)', marginBottom: '8px' }}><Activity size={20}/> Exercise & Activity</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{detailed_feedback.exercise}</p>
              </div>
              
              <div>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)', marginBottom: '8px' }}><Brain size={20}/> Stress Management</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{detailed_feedback.stress_management}</p>
              </div>
              
              <div>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)', marginBottom: '8px' }}><Sun size={20}/> Lifestyle & Routine</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{detailed_feedback.lifestyle}</p>
              </div>
              
              <div style={{ marginTop: '16px' }}>
                <h3 style={{ color: 'var(--text-main)', marginBottom: '12px' }}>Your Action Plan</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '12px' }}>
                    <h4 style={{ marginBottom: '12px', color: 'var(--accent)' }}>Daily Plan</h4>
                    <ul style={{ listStylePosition: 'inside', lineHeight: '1.6', margin: 0, padding: 0, color: 'var(--text-muted)' }}>
                      {detailed_feedback.daily_plan.map((item, i) => <li key={i} style={{ marginBottom: '8px' }}>{item}</li>)}
                    </ul>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '12px' }}>
                    <h4 style={{ marginBottom: '12px', color: 'var(--secondary)' }}>Weekly Goals</h4>
                    <ul style={{ listStylePosition: 'inside', lineHeight: '1.6', margin: 0, padding: 0, color: 'var(--text-muted)' }}>
                      {detailed_feedback.weekly_goals.map((item, i) => <li key={i} style={{ marginBottom: '8px' }}>{item}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
              
              <div style={{ marginTop: '16px', padding: '16px', background: 'rgba(16, 185, 129, 0.1)', borderLeft: '4px solid var(--success)', borderRadius: '8px' }}>
                <strong style={{ color: 'var(--success)' }}>Long-term Impact:</strong> <span style={{ color: 'var(--text-muted)' }}>{detailed_feedback.long_term_impacts}</span>
              </div>
            </div>
            
            <div style={{ marginTop: '32px', textAlign: 'center' }}>
              <button className="btn btn-primary" onClick={() => setShowFeedbackModal(false)}>Close Feedback</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ResultsPage;
