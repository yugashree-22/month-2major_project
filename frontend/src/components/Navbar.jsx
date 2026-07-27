import { useState } from 'react';
import { useTheme } from '../ThemeContext';
import { Moon, Sun, User, MoonStar, ArrowLeft, Edit, MessageSquare, LogOut, Settings, X } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

function Navbar({ isAuthenticated, onLogout }) {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';
  
  const [showDropdown, setShowDropdown] = useState(false);
  const username = localStorage.getItem('sleepAppUsername') || 'Guest';

  return (
    <nav className="navbar fade-in">
      <div className="nav-brand" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {!isHome && (
          <button onClick={() => navigate(-1)} className="icon-btn" title="Go Back" style={{ marginRight: '8px' }}>
            <ArrowLeft size={24} />
          </button>
        )}
        <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }} onClick={() => navigate('/')}>
          <MoonStar size={28} className="brand-icon" style={{ color: 'var(--primary)' }} />
          Sleep Quality Predictor
        </div>
      </div>
      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/history" className="nav-link">History</Link>
        <Link to="/privacy-policy" className="nav-link">Privacy Policy</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
        <Link to="/dashboard" className="nav-link">Check Sleep</Link>
      </div>
      <div className="nav-actions" style={{ position: 'relative' }}>
        <button onClick={toggleTheme} className="icon-btn" title="Toggle Theme">
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <div style={{ position: 'relative' }}>
          <button 
            onClick={() => {
              if (isAuthenticated) {
                setShowDropdown(!showDropdown);
              } else {
                navigate('/profile-setup');
              }
            }} 
            className="icon-btn" 
            title="User Profile"
          >
            <User size={20} />
          </button>
          
          {isAuthenticated && showDropdown && (
            <div className="profile-dropdown fade-up" style={{ 
              position: 'absolute', right: 0, top: '40px', 
              background: 'var(--glass-bg)', backdropFilter: 'blur(20px)',
              border: '1px solid var(--glass-border)', borderRadius: '16px',
              minWidth: '240px', zIndex: 2000,
              boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
              display: 'flex', flexDirection: 'column', overflow: 'hidden'
            }}>
              <div style={{ padding: '16px', borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)' }}>
                <div style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '4px', color: 'var(--text-main)' }}>{username}</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Premium Member</div>
              </div>
              
              <div style={{ padding: '8px' }}>
                <button className="dropdown-item" onClick={() => { setShowDropdown(false); navigate('/update-profile'); }} style={{ width: '100%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '12px', border: 'none', background: 'transparent', color: 'var(--text-main)', textAlign: 'left', cursor: 'pointer', borderRadius: '8px' }}>
                  <User size={16} /> Update Profile
                </button>
                <button className="dropdown-item" onClick={() => { setShowDropdown(false); navigate('/settings'); }} style={{ width: '100%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '12px', border: 'none', background: 'transparent', color: 'var(--text-main)', textAlign: 'left', cursor: 'pointer', borderRadius: '8px' }}>
                  <Settings size={16} /> Settings
                </button>
                <button className="dropdown-item" onClick={() => { setShowDropdown(false); navigate('/feedback'); }} style={{ width: '100%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '12px', border: 'none', background: 'transparent', color: 'var(--text-main)', textAlign: 'left', cursor: 'pointer', borderRadius: '8px' }}>
                  <MessageSquare size={16} /> Feedback
                </button>
                <div style={{ height: '1px', background: 'var(--glass-border)', margin: '8px 0' }}></div>
                <button className="dropdown-item" onClick={() => { setShowDropdown(false); if (onLogout) onLogout(); navigate('/'); }} style={{ width: '100%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '12px', border: 'none', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', textAlign: 'left', cursor: 'pointer', borderRadius: '8px', marginBottom: '4px' }}>
                  <LogOut size={16} /> Logout
                </button>
                <button className="dropdown-item" onClick={() => { setShowDropdown(false); navigate('/'); }} style={{ width: '100%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '12px', border: 'none', background: 'rgba(255, 255, 255, 0.1)', color: 'var(--text-main)', textAlign: 'left', cursor: 'pointer', borderRadius: '8px' }}>
                  <X size={16} /> Exit
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
