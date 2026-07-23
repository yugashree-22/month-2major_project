import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';

function PrivacyPolicy() {
  const navigate = useNavigate();

  return (
    <div className="app-wrapper fade-in" style={{ alignItems: 'flex-start', paddingTop: '40px' }}>
      <div className="app-container" style={{ maxWidth: '800px' }}>
        

        <div className="header">
          <Shield size={48} color="var(--primary)" style={{ marginBottom: '16px' }} />
          <h1>Privacy Policy</h1>
          <p>Your data security is our top priority</p>
        </div>

        <div className="content-section" style={{ lineHeight: '1.8', color: 'var(--text-muted)', marginTop: '30px' }}>
          <p><strong>Last Updated: July 2026</strong></p>
          
          <h3 style={{ color: 'var(--text-main)', marginTop: '20px' }}>1. Data Collection</h3>
          <p>We collect only the information necessary to provide you with personalized sleep predictions. This includes your daily habits, age, and basic profile information. We do not collect sensitive medical records.</p>
          
          <h3 style={{ color: 'var(--text-main)', marginTop: '20px' }}>2. Data Usage</h3>
          <p>Your data is used exclusively to train our AI model and generate personalized health recommendations for you. We do not sell or rent your personal information to third parties.</p>

          <h3 style={{ color: 'var(--text-main)', marginTop: '20px' }}>3. Data Storage</h3>
          <p>If you are using the application in local/demo mode, your data is stored locally in your browser (LocalStorage). In a production environment, data is securely encrypted and stored in our secure database infrastructure.</p>

          <h3 style={{ color: 'var(--text-main)', marginTop: '20px' }}>4. Your Rights</h3>
          <p>You have the right to request deletion of your account and all associated data at any time through the 'Update Profile' section of the dashboard.</p>
        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
