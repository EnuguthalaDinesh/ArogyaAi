import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ChatInterface from './components/ChatInterface';
import FeaturesSection from './components/FeaturesSection';
import TechStackSection from './components/TechStackSection';
import ImpactSection from './components/ImpactSection';
import Footer from './components/Footer';

function App() {
  const [showChat, setShowChat] = useState(false);

  const handleStartChat = () => {
    setShowChat(true);
  };

  const handleCloseChat = () => {
    setShowChat(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <Navbar onStartChat={handleStartChat} />
      
      {showChat && <ChatInterface onClose={handleCloseChat} />}
      
      <HeroSection onStartChat={handleStartChat} />
      <FeaturesSection />
      <TechStackSection />
      <ImpactSection />
      <Footer />
    </div>
  );
}

export default App;