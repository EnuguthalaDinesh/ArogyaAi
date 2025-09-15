import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, MessageCircle, Languages, Shield } from 'lucide-react';

interface HeroSectionProps {
  onStartChat: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onStartChat }) => {
  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <div className="flex justify-center mb-8">
            <div className="p-4 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full">
              <MessageCircle className="h-16 w-16 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">
              ArogyaAI
            </span>
            <br />
            Your Multilingual Healthcare Triage Assistant
          </h1>
          
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            Accessible healthcare guidance in your local language. Get instant medical triage support with AI-powered assistance in Hindi, Telugu, Tamil, Marathi, Bengali, and English.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button 
              onClick={onStartChat}
              className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white text-lg px-8 py-3 rounded-full shadow-lg transform transition hover:scale-105"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Start Chat
            </Button>
            <Button 
              onClick={scrollToFeatures}
              variant="outline"
              className="text-lg px-8 py-3 rounded-full border-2 border-blue-500 text-blue-600 hover:bg-blue-50"
            >
              Learn More
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-blue-100">
              <Languages className="h-12 w-12 text-blue-500 mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Multilingual Support</h3>
              <p className="text-gray-600 text-sm">Healthcare guidance in 6+ Indian languages</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-teal-100">
              <Shield className="h-12 w-12 text-teal-500 mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Smart Triage</h3>
              <p className="text-gray-600 text-sm">AI-powered urgency assessment and recommendations</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-green-100">
              <MessageCircle className="h-12 w-12 text-green-500 mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">24/7 Available</h3>
              <p className="text-gray-600 text-sm">Round-the-clock healthcare assistance</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;