import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LandingPage from './LandingPage';
import Dashboard from './Dashboard';
import ProfileSetup from './components/ProfileSetup';
import AccountSetup from './components/AccountSetup';
import ResultsPage from './components/ResultsPage';
import PageTransition from './components/PageTransition';
import AboutPage from './components/AboutPage';
import PrivacyPolicy from './components/PrivacyPolicy';
import FeedbackPage from './components/FeedbackPage';
import UpdateProfile from './components/UpdateProfile';
import Settings from './components/Settings';
import AIChatbot from './components/AIChatbot';
import HealthyDiet from './components/HealthyDiet';
import PositiveMindset from './components/PositiveMindset';
import SleepFacts from './components/SleepFacts';
import DailyHabits from './components/DailyHabits';
import PredictionPage from './components/PredictionPage';
import HistoryPage from './components/HistoryPage';
import Login from './Login'; // If still needed for normal login

import Contact from './components/Contact';

function AnimatedRoutes({ isAuthenticated, handleLogin, handleLogout }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><LandingPage /></PageTransition>} />
        
        <Route path="/predict" element={<PageTransition><PredictionPage /></PageTransition>} />
        
        <Route path="/login" element={
          <PageTransition>
            <div className="app-wrapper">
              <Login onLogin={handleLogin} onBack={() => {}} />
            </div>
          </PageTransition>
        } />

        <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
        <Route path="/privacy-policy" element={<PageTransition><PrivacyPolicy /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
        <Route path="/feedback" element={<PageTransition><FeedbackPage /></PageTransition>} />
        <Route path="/update-profile" element={<PageTransition><UpdateProfile /></PageTransition>} />
        <Route path="/settings" element={<PageTransition><Settings /></PageTransition>} />
        
        <Route path="/profile-setup" element={<PageTransition><ProfileSetup /></PageTransition>} />
        <Route path="/account-setup" element={<PageTransition><AccountSetup onLogin={handleLogin} /></PageTransition>} />
        
        <Route path="/dashboard" element={
          <PageTransition>
            <div className="app-wrapper">
              <Dashboard onLogout={handleLogout} />
            </div>
          </PageTransition>
        } />
        
        <Route path="/results" element={<PageTransition><ResultsPage /></PageTransition>} />
        <Route path="/history" element={<PageTransition><HistoryPage /></PageTransition>} />
        
        {/* Recommendation Routes */}
        <Route path="/chatbot" element={<PageTransition><AIChatbot /></PageTransition>} />
        <Route path="/healthy-diet" element={<PageTransition><HealthyDiet /></PageTransition>} />
        <Route path="/positive-mindset" element={<PageTransition><PositiveMindset /></PageTransition>} />
        <Route path="/sleep-facts" element={<PageTransition><SleepFacts /></PageTransition>} />
        <Route path="/daily-habits" element={<PageTransition><DailyHabits /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

export default AnimatedRoutes;
