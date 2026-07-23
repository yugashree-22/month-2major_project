import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const occupationOptions = [
  "Student", "Homemaker", "Freelancer", "Teacher", 
  "Software Engineer", "Doctor", "Nurse", "Business Owner", 
  "Government Employee", "Private Employee", "Engineer", 
  "Accountant", "Lawyer", "Police Officer", "Driver", 
  "Farmer", "Designer", "Content Creator", "Self-Employed", 
  "Retired", "Unemployed", "Other"
];

function ProfileSetup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
    phone: '',
    gender: '',
    dob: '',
    age: '',
    nationality: '',
    address: '',
    city: '',
    state: '',
    country: '',
    zip: '',
    education: '',
    occupation: '',
    height: '',
    weight: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = (e) => {
    e.preventDefault();
    localStorage.setItem('sleepAppProfile', JSON.stringify(formData));
    navigate('/account-setup');
  };

  return (
    <div className="app-wrapper">
      <div className="app-container fade-up" style={{ maxWidth: '800px', padding: '40px' }}>
        
        <div className="header">
          <h1>Registration - Step 1</h1>
          <p>Please enter your personal information to get started.</p>
        </div>
        
        <form onSubmit={handleNext}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>First Name</label>
              <input type="text" name="firstName" className="form-control" required onChange={handleChange} value={formData.firstName} />
            </div>
            <div className="form-group">
              <label>Middle Name</label>
              <input type="text" name="middleName" className="form-control" onChange={handleChange} value={formData.middleName} />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input type="text" name="lastName" className="form-control" required onChange={handleChange} value={formData.lastName} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="email" className="form-control" required onChange={handleChange} value={formData.email} />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" name="phone" className="form-control" required onChange={handleChange} value={formData.phone} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Gender</label>
              <select name="gender" className="form-control custom-select" required onChange={handleChange} value={formData.gender}>
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
            <div className="form-group">
              <label>Date of Birth</label>
              <input type="date" name="dob" className="form-control" required onChange={handleChange} value={formData.dob} />
            </div>
            <div className="form-group">
              <label>Age</label>
              <input type="number" name="age" className="form-control" required onChange={handleChange} value={formData.age} />
            </div>
            <div className="form-group">
              <label>Nationality</label>
              <input type="text" name="nationality" className="form-control" required onChange={handleChange} value={formData.nationality} />
            </div>
          </div>

          <div className="form-group">
            <label>Address</label>
            <input type="text" name="address" className="form-control" required onChange={handleChange} value={formData.address} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>City</label>
              <input type="text" name="city" className="form-control" required onChange={handleChange} value={formData.city} />
            </div>
            <div className="form-group">
              <label>State/Province</label>
              <input type="text" name="state" className="form-control" required onChange={handleChange} value={formData.state} />
            </div>
            <div className="form-group">
              <label>Country</label>
              <input type="text" name="country" className="form-control" required onChange={handleChange} value={formData.country} />
            </div>
            <div className="form-group">
              <label>Postal/ZIP Code</label>
              <input type="text" name="zip" className="form-control" required onChange={handleChange} value={formData.zip} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Education</label>
              <select name="education" className="form-control custom-select" required onChange={handleChange} value={formData.education}>
                <option value="">Select</option>
                <option value="High School">High School</option>
                <option value="Bachelor's">Bachelor's</option>
                <option value="Master's">Master's</option>
                <option value="PhD">PhD</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Occupation</label>
              <select name="occupation" className="form-control custom-select" required onChange={handleChange} value={formData.occupation}>
                <option value="">Select Occupation</option>
                {occupationOptions.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Height (cm)</label>
              <input type="number" name="height" className="form-control" required onChange={handleChange} value={formData.height} />
            </div>
            <div className="form-group">
              <label>Weight (kg)</label>
              <input type="number" name="weight" className="form-control" required onChange={handleChange} value={formData.weight} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px', marginTop: '32px', justifyContent: 'flex-end' }}>
            <button type="button" className="btn" style={{ background: 'var(--glass-bg)', color: 'var(--text-main)', border: '1px solid var(--glass-border)' }} onClick={() => navigate('/')}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" style={{ display: 'flex', gap: '8px' }}>
              Next <ArrowRight size={20} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProfileSetup;
