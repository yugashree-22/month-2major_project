import { useState } from 'react';
import { auth, googleProvider, facebookProvider, isMock } from './firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { ArrowLeft, UserPlus, LogIn, Mail, Lock } from 'lucide-react';
import './index.css';

const occupationOptions = [
  "Student", "Homemaker", "Freelancer", "Teacher", 
  "Software Engineer", "Doctor", "Nurse", "Business Owner", 
  "Government Employee", "Private Employee", "Engineer", 
  "Accountant", "Lawyer", "Police Officer", "Driver", 
  "Farmer", "Designer", "Content Creator", "Self-Employed", 
  "Retired", "Unemployed", "Other"
];

function Login({ onLogin, onBack }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Profile fields
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [occupation, setOccupation] = useState('');
  const [educationLevel, setEducationLevel] = useState('');
  const [sleepGoal, setSleepGoal] = useState('');

  const [isRegistering, setIsRegistering] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    if (isRegistering && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      if (isMock) {
        // Save profile locally if registering
        if (isRegistering) {
          localStorage.setItem('userProfile', JSON.stringify({ fullName, age, gender, occupation, educationLevel, sleepGoal }));
        }
        onLogin();
        return;
      }
      
      if (isRegistering) {
        await createUserWithEmailAndPassword(auth, email, password);
        // Normally you'd save the profile data to Firestore here
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      onLogin();
    } catch (err) {
      console.error(err);
      setError(err.message || 'Authentication failed. Check console for details.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      if (isMock) {
        onLogin();
        return;
      }
      await signInWithPopup(auth, googleProvider);
      onLogin();
    } catch (err) {
      console.error(err);
      setError(err.message || 'Google Login failed.');
      setLoading(false);
    }
  };

  const handleFacebookLogin = async () => {
    try {
      setLoading(true);
      if (isMock) {
        onLogin();
        return;
      }
      await signInWithPopup(auth, facebookProvider);
      onLogin();
    } catch (err) {
      console.error(err);
      setError(err.message || 'Facebook Login failed.');
      setLoading(false);
    }
  };

  return (
    <div className="app-container login-container fade-in" style={{ maxWidth: isRegistering ? '600px' : '450px', maxHeight: '90vh', overflowY: 'auto' }}>
      
      <button onClick={onBack} className="icon-btn" style={{ position: 'absolute', top: '20px', left: '20px' }} title="Back to Home">
        <ArrowLeft size={24} />
      </button>

      <div className="header" style={{ marginTop: '20px' }}>
        <h1>
          {isRegistering ? <UserPlus size={32} className="brand-icon" style={{ color: 'var(--primary)' }}/> : <LogIn size={32} className="brand-icon" style={{ color: 'var(--primary)' }}/>}
          {isRegistering ? ' Create Account' : ' Welcome Back'}
        </h1>
        <p>{isRegistering ? 'Join us to track and improve your sleep' : 'Log in to view your sleep insights'}</p>
      </div>

      <form onSubmit={handleSubmit} className="login-form">
        {error && <div className="error-message">{error}</div>}
        
        {isRegistering && (
          <div className="form-group input-group">
            <label>Full Name</label>
            <input 
              type="text" 
              value={fullName} 
              onChange={(e) => setFullName(e.target.value)} 
              className="form-control" 
              placeholder="Enter your full name"
              required={isRegistering} 
            />
          </div>
        )}

        <div className="form-group input-group">
          <label>Email Address</label>
          <div style={{ position: 'relative' }}>
             <input 
               type="email" 
               value={email} 
               onChange={(e) => {
                 setEmail(e.target.value);
                 setError('');
               }} 
               className="form-control" 
               placeholder="Enter your email"
               required 
               style={{ paddingLeft: '40px' }}
             />
             <Mail size={18} style={{ position: 'absolute', left: '14px', top: '16px', color: 'var(--text-muted)' }} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group input-group">
            <label>Password</label>
            <div style={{ position: 'relative' }}>
               <input 
                 type="password" 
                 value={password} 
                 onChange={(e) => {
                   setPassword(e.target.value);
                   setError('');
                 }} 
                 className="form-control" 
                 placeholder="Password"
                 required 
                 style={{ paddingLeft: '40px' }}
               />
               <Lock size={18} style={{ position: 'absolute', left: '14px', top: '16px', color: 'var(--text-muted)' }} />
            </div>
          </div>
          {isRegistering && (
            <div className="form-group input-group">
              <label>Confirm Password</label>
              <div style={{ position: 'relative' }}>
                 <input 
                   type="password" 
                   value={confirmPassword} 
                   onChange={(e) => setConfirmPassword(e.target.value)} 
                   className="form-control" 
                   placeholder="Confirm Password"
                   required={isRegistering}
                   style={{ paddingLeft: '40px' }} 
                 />
                 <Lock size={18} style={{ position: 'absolute', left: '14px', top: '16px', color: 'var(--text-muted)' }} />
              </div>
            </div>
          )}
        </div>

        {isRegistering && (
          <>
            <div className="form-row">
              <div className="form-group">
                <label>Age</label>
                <input 
                  type="number" value={age} 
                  onChange={(e) => setAge(e.target.value)} className="form-control" 
                  placeholder="e.g. 25" min="1" max="120" required={isRegistering}
                />
              </div>
              <div className="form-group">
                <label>Gender</label>
                <select value={gender} onChange={(e) => setGender(e.target.value)} className="form-control custom-select" required={isRegistering}>
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Occupation</label>
                <select value={occupation} onChange={(e) => setOccupation(e.target.value)} className="form-control custom-select" required={isRegistering}>
                  <option value="">Select Occupation</option>
                  {occupationOptions.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Education</label>
                <select value={educationLevel} onChange={(e) => setEducationLevel(e.target.value)} className="form-control custom-select" required={isRegistering}>
                  <option value="">Select Level</option>
                  <option value="High School">High School</option>
                  <option value="Bachelor's">Bachelor's</option>
                  <option value="Master's">Master's</option>
                  <option value="PhD">PhD</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Sleep Goal</label>
              <input 
                type="text" value={sleepGoal} 
                onChange={(e) => setSleepGoal(e.target.value)} className="form-control" 
                placeholder="e.g. Sleep 8 hours, wake up early"
              />
            </div>
          </>
        )}

        <button type="submit" className="btn login-btn" disabled={loading}>
          {loading ? 'Processing...' : (isRegistering ? 'Create Account' : 'Log In')}
        </button>
        
        <div className="social-login" style={{ marginTop: '16px' }}>
           <button type="button" className="btn btn-secondary" onClick={handleGoogleLogin} disabled={loading} style={{ display: 'flex', gap: '8px' }}>
             Continue with Google
           </button>
           <button type="button" className="btn btn-secondary" onClick={handleFacebookLogin} disabled={loading} style={{ display: 'flex', gap: '8px' }}>
             Continue with Facebook
           </button>
        </div>
        
        <div className="login-footer">
          <p>
            {isRegistering ? 'Already have an account? ' : "Don't have an account? "}
            <a href="#" onClick={(e) => {
              e.preventDefault();
              setIsRegistering(!isRegistering);
              setError('');
            }}>
              {isRegistering ? 'Log in' : 'Sign up'}
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Login;
