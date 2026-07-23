import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { auth } from '../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';

function AccountSetup({ onLogin }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleComplete = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      localStorage.setItem('sleepAppUsername', formData.username);
      
      if (auth.isMock) {
        if (onLogin) onLogin();
        navigate('/dashboard');
        return;
      }
      
      // Create user with Firebase Auth (we use email as username for simplicity in this demo if needed, or just dummy email since username was requested)
      // Since Firebase requires email, we'll append a dummy domain if username is provided, or you can adjust this based on backend.
      const dummyEmail = `${formData.username.replace(/[^a-zA-Z0-9]/g, '')}@sleepapp.demo`;
      await createUserWithEmailAndPassword(auth, dummyEmail, formData.password);
      if (onLogin) onLogin();
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-wrapper">
      <div className="app-container fade-up">
        
        
        <div className="header">
          <h1>Account Setup</h1>
          <p>Create your credentials</p>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleComplete}>
          <div className="form-group">
            <label>Create Username</label>
            <input type="text" name="username" className="form-control" required onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Create Password</label>
            <div style={{ position: 'relative' }}>
              <input type={showPassword ? "text" : "password"} name="password" className="form-control" required onChange={handleChange} style={{ paddingRight: '40px' }} />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)} 
                style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: 'var(--text-muted)', zIndex: 10 }}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            </div>
            <small style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>
              (Suggested: 8+ characters, including @, _, etc.)
            </small>
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <div style={{ position: 'relative' }}>
              <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" className="form-control" required onChange={handleChange} style={{ paddingRight: '40px' }} />
              <button 
                type="button" 
                onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
                style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: 'var(--text-muted)', zIndex: 10 }}
                title={showConfirmPassword ? "Hide password" : "Show password"}
              >
                {showConfirmPassword ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px', marginTop: '32px' }}>
            <button type="button" className="btn" style={{ background: 'var(--glass-bg)', color: 'var(--text-main)', border: '1px solid var(--glass-border)' }} onClick={() => navigate('/')}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Complete Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AccountSetup;
