import { useState } from 'react';

const occupationOptions = [
  "Student", "School Student", "College Student", "Employee", 
  "Software Engineer", "Teacher", "Doctor", "Nurse", 
  "Homemaker", "House Husband", "Business", "Freelancer", 
  "Home Maid", "Shift Worker", "Other"
];

function ProfileModal({ onClose, onContinue }) {
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    gender: '',
    occupation: '',
    educationLevel: '',
    country: '',
    sleepGoal: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    // Simulate save
    console.log("Profile data saved temporarily:", formData);
    alert("Profile saved locally!");
  };

  const handleContinue = (e) => {
    e.preventDefault();
    onContinue(formData);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content fade-up">
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h2>Your Profile</h2>
        <p>Tell us a bit about yourself to personalize your insights.</p>
        
        <form>
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" name="fullName" value={formData.fullName} 
              onChange={handleChange} className="form-control" 
              placeholder="Enter your full name" 
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Age</label>
              <input 
                type="number" name="age" value={formData.age} 
                onChange={handleChange} className="form-control" 
                placeholder="e.g. 25" min="1" max="120"
              />
            </div>
            <div className="form-group">
              <label>Gender</label>
              <select name="gender" value={formData.gender} onChange={handleChange} className="form-control custom-select">
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          
          <div className="form-group">
            <label>Occupation</label>
            <select name="occupation" value={formData.occupation} onChange={handleChange} className="form-control custom-select">
              <option value="">Select Occupation</option>
              {occupationOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
          
          <div className="form-row">
             <div className="form-group">
              <label>Education Level</label>
              <select name="educationLevel" value={formData.educationLevel} onChange={handleChange} className="form-control custom-select">
                <option value="">Select Level</option>
                <option value="High School">High School</option>
                <option value="Bachelor's">Bachelor's</option>
                <option value="Master's">Master's</option>
                <option value="PhD">PhD</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Country</label>
              <input 
                type="text" name="country" value={formData.country} 
                onChange={handleChange} className="form-control" 
                placeholder="e.g. USA, India"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Sleep Goal</label>
            <input 
              type="text" name="sleepGoal" value={formData.sleepGoal} 
              onChange={handleChange} className="form-control" 
              placeholder="e.g. Sleep 8 hours, wake up early"
            />
          </div>
          
          <div className="form-row">
            <button type="button" className="btn btn-secondary" onClick={handleSave} style={{ flex: 1 }}>
              Save
            </button>
            <button type="button" className="btn btn-primary" onClick={handleContinue} style={{ flex: 1, marginTop: 0 }}>
              Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProfileModal;
