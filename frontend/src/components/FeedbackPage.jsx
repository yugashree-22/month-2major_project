import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';

function FeedbackPage() {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) {
      alert("Please select a star rating");
      return;
    }
    // Simulate backend submission
    setTimeout(() => {
      setSubmitted(true);
    }, 500);
  };

  if (submitted) {
    return (
      <div className="app-wrapper fade-in">
        <div className="app-container" style={{ textAlign: 'center' }}>
          <Star size={64} color="var(--warning)" style={{ marginBottom: '20px', fill: 'var(--warning)' }} />
          <h2>Thank You!</h2>
          <p>Your feedback has been successfully submitted. We appreciate your help in improving the Sleep Quality Predictor.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')} style={{ marginTop: '20px' }}>Return to Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-wrapper fade-in">
      <div className="app-container">
        <div className="header">
          <h1>Leave Feedback</h1>
          <p>How was your experience?</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          <div className="star-rating" style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  transition: 'transform 0.2s',
                  transform: (hover || rating) >= star ? 'scale(1.2)' : 'scale(1)'
                }}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHover(star)}
                onMouseLeave={() => setHover(0)}
              >
                <Star 
                  size={40} 
                  color={(hover || rating) >= star ? 'var(--warning)' : 'var(--text-muted)'} 
                  style={{ fill: (hover || rating) >= star ? 'var(--warning)' : 'none', transition: 'fill 0.2s, color 0.2s' }}
                />
              </button>
            ))}
          </div>

          <div className="form-group" style={{ width: '100%', marginBottom: '20px' }}>
            <label>Additional Comments (Optional)</label>
            <textarea 
              className="form-control" 
              rows="5" 
              placeholder="Tell us what you liked or how we can improve..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              style={{ resize: 'none' }}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
}

export default FeedbackPage;
