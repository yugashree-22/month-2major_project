import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Moon, Sun, Monitor, Type, UserPlus, UserCog, Bell, Globe, Shield, HelpCircle, Info } from 'lucide-react';
import { useTheme } from '../ThemeContext';

function Settings() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  
  const [fontSize, setFontSize] = useState('Medium');
  const [language, setLanguage] = useState('English');
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="app-wrapper fade-in" style={{ alignItems: 'flex-start', paddingTop: '40px' }}>
      <div className="app-container" style={{ maxWidth: '800px', width: '100%' }}>
        <button className="icon-btn" style={{ position: 'absolute', top: 20, left: 20 }} onClick={() => navigate(-1)}>
          <ArrowLeft size={24} />
        </button>

        <div className="header">
          <h1>Settings</h1>
          <p>Manage your application preferences</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Appearance */}
          <div>
            <h3 style={{ color: 'var(--primary)', marginBottom: '16px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '8px' }}>Appearance</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Monitor size={18} /> Change Theme
                </label>
                <button 
                  className="btn btn-secondary" 
                  style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '8px', padding: '12px' }}
                  onClick={toggleTheme}
                >
                  {theme === 'dark' ? <><Moon size={18} /> Dark Mode Active</> : <><Sun size={18} /> Light Mode Active</>}
                </button>
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Type size={18} /> Change Font Size
                </label>
                <select className="form-control custom-select" value={fontSize} onChange={(e) => setFontSize(e.target.value)}>
                  <option value="Small">Small</option>
                  <option value="Medium">Medium</option>
                  <option value="Large">Large</option>
                </select>
              </div>
            </div>
          </div>

          {/* Account */}
          <div>
            <h3 style={{ color: 'var(--primary)', marginBottom: '16px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '8px' }}>Account Management</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
              <button className="btn btn-secondary" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', padding: '12px' }}>
                <UserPlus size={18} /> Add Account
              </button>
              <button className="btn btn-secondary" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', padding: '12px' }}>
                <UserCog size={18} /> Manage Account
              </button>
            </div>
          </div>

          {/* Preferences */}
          <div>
            <h3 style={{ color: 'var(--primary)', marginBottom: '16px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '8px' }}>Preferences</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
              <div className="form-group" style={{ margin: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', border: '1px solid var(--glass-border)', borderRadius: '8px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                  <Bell size={18} /> Notification Settings
                </label>
                <input 
                  type="checkbox" 
                  checked={notifications} 
                  onChange={(e) => setNotifications(e.target.checked)} 
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Globe size={18} /> Language Selection
                </label>
                <select className="form-control custom-select" value={language} onChange={(e) => setLanguage(e.target.value)}>
                  <option value="English">English</option>
                  <option value="Spanish">Spanish</option>
                  <option value="French">French</option>
                  <option value="German">German</option>
                </select>
              </div>
            </div>
          </div>

          {/* Other */}
          <div>
            <h3 style={{ color: 'var(--primary)', marginBottom: '16px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '8px' }}>Support & Privacy</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
              <button className="btn btn-secondary" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', padding: '12px' }}>
                <Shield size={18} /> Privacy Settings
              </button>
              <button className="btn btn-secondary" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', padding: '12px' }}>
                <HelpCircle size={18} /> Help & Support
              </button>
              <button className="btn btn-secondary" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', padding: '12px', gridColumn: '1 / -1' }}>
                <Info size={18} /> About the Application
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Settings;
