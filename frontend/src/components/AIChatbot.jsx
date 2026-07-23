import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Bot, User } from 'lucide-react';
import Papa from 'papaparse';

function AIChatbot() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello! I am your AI Sleep Assistant. Ask me anything about your sleep health, like "Why do I wake up at night?" or "How much sleep do I need?"' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [knowledgeBase, setKnowledgeBase] = useState([]);
  const endOfMessagesRef = useRef(null);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Load the CSV knowledge base
    fetch('/faq.csv')
      .then(response => response.text())
      .then(csvText => {
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            setKnowledgeBase(results.data);
          }
        });
      })
      .catch(err => console.error('Failed to load knowledge base', err));
  }, []);

  const calculateScore = (text, query) => {
    if (!text) return 0;
    const textWords = text.toLowerCase().split(/\W+/);
    const queryWords = query.toLowerCase().split(/\W+/).filter(w => w.length > 2);
    let score = 0;
    for (const w of queryWords) {
      if (textWords.includes(w)) {
        score++;
      }
    }
    return score;
  };

  const generateAIResponse = (userText) => {
    if (knowledgeBase.length === 0) {
      return "I'm still loading my knowledge base. Please try again in a moment.";
    }

    let bestMatch = null;
    let maxScore = 0;

    for (const entry of knowledgeBase) {
      const qScore = calculateScore(entry.Question, userText);
      const aScore = calculateScore(entry.Answer, userText) * 0.5;
      const totalScore = qScore + aScore;

      if (totalScore > maxScore) {
        maxScore = totalScore;
        bestMatch = entry;
      }
    }

    if (maxScore > 0 && bestMatch) {
      return bestMatch.Answer;
    }

    return "That's a great question, but I don't have the exact answer in my current knowledge base. I highly recommend checking our 'Sleep Facts' or 'Healthy Diet' pages for more insights!";
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking and typing delay
    setTimeout(() => {
      const aiResponse = { sender: 'ai', text: generateAIResponse(userMessage.text) };
      setIsTyping(false);
      setMessages(prev => [...prev, aiResponse]);
    }, 1200);
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'var(--bg-gradient)', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: '900px', height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--bg-color)', boxShadow: 'var(--glass-shadow)', position: 'relative' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid var(--glass-border)', background: 'var(--nav-bg)', zIndex: 10 }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))', padding: '8px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot size={24} color="white" />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--text-main)' }}>Sleep Assistant AI</h2>
              <span style={{ fontSize: '0.85rem', color: 'var(--success)' }}>● Online</span>
            </div>
          </div>
        </div>

        {/* Chat History */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', scrollBehavior: 'smooth', background: 'var(--bg-color)' }}>
          {messages.map((msg, index) => (
            <div key={index} style={{ 
              display: 'flex', 
              flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row',
              alignItems: 'flex-end',
              gap: '12px',
              animation: 'slideUp 0.3s ease-out forwards'
            }}>
              <div style={{ 
                width: '36px', height: '36px', borderRadius: '50%', 
                background: msg.sender === 'user' ? 'var(--card-bg)' : 'linear-gradient(135deg, var(--primary), var(--secondary))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, border: '1px solid var(--glass-border)'
              }}>
                {msg.sender === 'user' ? <User size={18} /> : <Bot size={18} color="white" />}
              </div>
              <div style={{
                background: msg.sender === 'user' ? 'var(--primary)' : 'var(--card-bg)',
                color: msg.sender === 'user' ? '#fff' : 'var(--text-main)',
                padding: '12px 18px',
                borderRadius: '20px',
                borderBottomRightRadius: msg.sender === 'user' ? '4px' : '20px',
                borderBottomLeftRadius: msg.sender === 'ai' ? '4px' : '20px',
                maxWidth: '75%',
                fontSize: '1rem',
                lineHeight: '1.5',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }}>
                {msg.text}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: '12px', animation: 'fadeIn 0.3s' }}>
              <div style={{ 
                width: '36px', height: '36px', borderRadius: '50%', 
                background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0
              }}>
                <Bot size={18} color="white" />
              </div>
              <div style={{
                background: 'var(--card-bg)',
                padding: '16px 20px',
                borderRadius: '20px',
                borderBottomLeftRadius: '4px',
                display: 'flex',
                gap: '6px'
              }}>
                <span className="typing-dot"></span>
                <span className="typing-dot" style={{ animationDelay: '0.2s' }}></span>
                <span className="typing-dot" style={{ animationDelay: '0.4s' }}></span>
              </div>
            </div>
          )}
          <div ref={endOfMessagesRef} />
        </div>

        {/* Input Box Fixed At Bottom */}
        <div style={{ padding: '20px 24px', borderTop: '1px solid var(--glass-border)', background: 'var(--nav-bg)', zIndex: 10 }}>
          <form onSubmit={handleSend} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me about your sleep..."
              className="form-control"
              style={{ flex: 1, borderRadius: '30px', padding: '16px 24px', background: 'var(--input-bg)', border: '1px solid var(--glass-border)' }}
              disabled={isTyping}
            />
            <button 
              type="submit" 
              disabled={!input.trim() || isTyping}
              style={{ 
                background: input.trim() && !isTyping ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'var(--card-bg)', 
                color: input.trim() && !isTyping ? '#fff' : 'var(--text-muted)',
                border: 'none', borderRadius: '50%', width: '54px', height: '54px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: input.trim() && !isTyping ? 'pointer' : 'not-allowed',
                transition: 'all 0.3s ease',
                flexShrink: 0
              }}
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
      
      <style>{`
        .typing-dot {
          width: 8px;
          height: 8px;
          background: var(--text-muted);
          border-radius: 50%;
          animation: typeBounce 1.4s infinite ease-in-out both;
        }
        @keyframes typeBounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

export default AIChatbot;
