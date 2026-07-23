import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import FeatureCard from './components/FeatureCard';
import Footer from './components/Footer';
import { BrainCircuit, Lightbulb, BarChart3, HeartPulse, ShieldCheck, Zap } from 'lucide-react';

function LandingPage() {

  return (
    <div className="landing-page" id="home">
      
      <HeroSlider />

      <section className="section-container" id="features">
        <h2 className="section-title fade-up">Explore Our Features</h2>
        <div className="features-grid">
          <FeatureCard 
            icon={<BrainCircuit size={48} className="lucide-icon" />}
            title="AI-powered Sleep Insights"
            description="Get personalized predictions on your sleep quality based on your daily lifestyle metrics and AI analysis."
          />
          <FeatureCard 
            icon={<Lightbulb size={48} className="lucide-icon" />}
            title="Daily Health Tip"
            description="Receive daily actionable tips to improve your sleep hygiene, diet, and exercise routines."
          />
          <FeatureCard 
            icon={<BarChart3 size={48} className="lucide-icon" />}
            title="Sleep Facts"
            description="Learn interesting facts about sleep cycles and how rest affects your cognitive performance and longevity."
          />
        </div>
      </section>

      <section className="section-container" id="about">
        <h2 className="section-title fade-up">Why Sleep Matters</h2>
        <div className="features-grid">
          <FeatureCard 
            icon={<HeartPulse size={48} className="lucide-icon" />}
            title="Heart Health"
            description="Good sleep helps regulate blood pressure and keeps your heart healthy."
          />
          <FeatureCard 
            icon={<ShieldCheck size={48} className="lucide-icon" />}
            title="Immune System"
            description="While you sleep, your immune system releases proteins called cytokines to fight inflammation."
          />
          <FeatureCard 
            icon={<Zap size={48} className="lucide-icon" />}
            title="Energy Levels"
            description="Wake up feeling refreshed and energized to tackle your daily tasks with maximum focus."
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default LandingPage;
