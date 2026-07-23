import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const images = [
  '/images/peaceful_sleep.png',
  '/images/healthy_food.png',
  '/images/reading_peacefully.png',
  '/images/yoga_exercise.png',
  '/images/morning_wellness.png',
];

function HeroSlider() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000); // 4 seconds transition

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero-slider" id="home">
      {images.map((img, index) => (
        <div
          key={index}
          className={`slide ${index === currentIndex ? 'active' : ''}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}
      <div className="hero-overlay"></div>
      
      <div className="hero-content">
        <h1>Sleep Quality Predictor</h1>
        <h2>Welcome to Sleep Quality Predictor</h2>
        <p>Analyze your sleep, understand your lifestyle, and improve your health with AI-powered insights.</p>
      </div>
    </div>
  );
}

export default HeroSlider;
