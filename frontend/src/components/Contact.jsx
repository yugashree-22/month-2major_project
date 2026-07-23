import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, MapPin, Send } from 'lucide-react';

function Contact() {
  const navigate = useNavigate();

  return (
    <div className="app-wrapper fade-in" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="app-container" style={{ maxWidth: '1000px' }}>
        

        <div className="header" style={{ marginBottom: '40px' }}>
          <h1>Contact Us</h1>
          <p>We're here to help you achieve better sleep.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          
          <div style={{ textAlign: 'left' }}>
            <h2 style={{ marginBottom: '24px' }}>Get in Touch</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ background: 'var(--glass-bg)', padding: '12px', borderRadius: '50%' }}><Mail color="var(--primary)" /></div>
                <div>
                  <strong>Email</strong>
                  <div style={{ opacity: 0.8 }}>support@sleeppredictor.ai</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ background: 'var(--glass-bg)', padding: '12px', borderRadius: '50%' }}><Phone color="var(--primary)" /></div>
                <div>
                  <strong>Phone</strong>
                  <div style={{ opacity: 0.8 }}>+1 (800) 123-4567</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ background: 'var(--glass-bg)', padding: '12px', borderRadius: '50%' }}><MapPin color="var(--primary)" /></div>
                <div>
                  <strong>Office Address</strong>
                  <div style={{ opacity: 0.8 }}>123 Innovation Drive<br/>Tech Valley, CA 94043</div>
                </div>
              </div>
            </div>

            <div style={{ width: '100%', height: '200px', background: '#ccc', borderRadius: '12px', overflow: 'hidden', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: '#666', fontWeight: 'bold' }}>
                Google Maps Placeholder
              </div>
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Map Placeholder" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
            </div>
          </div>

          <div className="feature-card" style={{ padding: '30px', textAlign: 'left' }}>
            <h2 style={{ marginBottom: '24px' }}>Send a Message</h2>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" className="form-control" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" className="form-control" placeholder="you@example.com" required />
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input type="text" className="form-control" placeholder="How can we help?" required />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea className="form-control" rows="5" placeholder="Type your message here..." required></textarea>
              </div>
              <button type="button" className="btn btn-primary" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                <Send size={18} /> Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Contact;
