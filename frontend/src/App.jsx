import { useState, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { auth, isMock } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import AnimatedRoutes from './AnimatedRoutes';
import Navbar from './components/Navbar';
import './index.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = async () => {
    try {
      if (isMock) {
        setIsAuthenticated(false);
      } else {
        await signOut(auth);
      }
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  if (loading) {
    return <div className="app-wrapper"><div className="app-container"><p>Loading...</p></div></div>;
  }

  return (
    <BrowserRouter>
      <Navbar isAuthenticated={isAuthenticated} onLogout={handleLogout} />
      <AnimatedRoutes 
        isAuthenticated={isAuthenticated} 
        handleLogin={handleLogin} 
        handleLogout={handleLogout} 
      />
    </BrowserRouter>
  );
}

export default App;
