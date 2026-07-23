import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';

function UpdateProfile() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dob: '',
    age: '',
    occupation: '',
    education: '',
    sleepGoal: '',
    username: '',
    password: '',
    confirmPassword: ''
  });

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Load existing data from localStorage
    const savedProfile = JSON.parse(localStorage.getItem('sleepAppProfile') || '{}');
    const savedUsername = localStorage.getItem('sleepAppUsername') || '';
    
    setFormData({
      ...formData,
      ...savedProfile,
      username: savedUsername
    });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password && formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    
    // Save to localStorage
    const { username, password, confirmPassword, ...profileData } = formData;
    localStorage.setItem('sleepAppProfile', JSON.stringify(profileData));
    localStorage.setItem('sleepAppUsername', username);
    
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  return (
    <div className="app-wrapper fade-in" style={{ alignItems: 'flex-start', paddingTop: '40px' }}>
      <div className="app-container" style={{ maxWidth: '800px' }}>
        <button className="icon-btn" style={{ position: 'absolute', top: 20, left: 20 }} onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={24} />
        </button>

        <div className="header">
          <h1>Update Profile</h1>
          <p>Edit your personal and account information</p>
        </div>

        {saved && (
          <div className="error-message fade-in" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', borderColor: 'rgba(16, 185, 129, 0.3)' }}>
            Profile updated successfully!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <h3 style={{ color: 'var(--primary)', marginBottom: '16px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '8px' }}>Personal Information</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>First Name</label>
              <input type="text" name="firstName" className="form-control" value={formData.firstName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input type="text" name="lastName" className="form-control" value={formData.lastName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" name="phone" className="form-control" value={formData.phone} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Date of Birth</label>
              <input type="date" name="dob" className="form-control" value={formData.dob} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Age</label>
              <input type="number" name="age" className="form-control" value={formData.age} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Occupation</label>
              <select name="occupation" className="form-control custom-select" onChange={handleChange} value={formData.occupation}>
                <option value="">Select Occupation</option>
                {["Student", "School Student", "College Student", "Employee", "Software Engineer", "Teacher", "Doctor", "Nurse", "Homemaker", "House Husband", "Business", "Freelancer", "Home Maid", "Shift Worker", "Other"].map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Education</label>
              <select name="education" className="form-control custom-select" onChange={handleChange} value={formData.education}>
                <option value="">Select Education</option>
                <option value="High School">High School</option>
                <option value="Bachelor's">Bachelor's</option>
                <option value="Master's">Master's</option>
                <option value="PhD">PhD</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label>Daily Sleep Goal (hours)</label>
              <input type="number" name="sleepGoal" className="form-control" value={formData.sleepGoal} onChange={handleChange} />
            </div>
          </div>

          <h3 style={{ color: 'var(--primary)', margin: '30px 0 16px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '8px' }}>Account Information</h3>
          
          <div className="form-group">
            <label>Username</label>
            <input type="text" name="username" className="form-control" required value={formData.username} onChange={handleChange} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>New Password (Leave blank to keep current)</label>
              <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Confirm New Password</label>
              <input type="password" name="confirmPassword" className="form-control" value={formData.confirmPassword} onChange={handleChange} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ display: 'flex', gap: '8px', marginTop: '30px' }}>
            <Save size={20} /> Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateProfile;
