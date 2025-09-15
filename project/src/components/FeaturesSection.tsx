import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Languages, Smartphone, MapPin, Heart, Wifi, Users } from 'lucide-react';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: Languages,
      title: 'Multilingual Support',
      description: 'Speech-to-text and text support in Hindi, Telugu, Tamil, Marathi, Bengali, and English for true accessibility.',
      color: 'text-blue-500'
    },
    {
      icon: Wifi,
      title: 'Low-Bandwidth Mode',
      description: 'Works seamlessly on WhatsApp and IVR systems, ensuring healthcare access even in areas with poor connectivity.',
      color: 'text-teal-500'
    },
    {
      icon: MapPin,
      title: 'Location-Based Referrals',
      description: 'Get recommendations for nearby hospitals, clinics, and healthcare facilities based on your location.',
      color: 'text-green-500'
    },
    {
      icon: Heart,
      title: 'Ayushman Bharat Integration',
      description: 'Connect with government healthcare schemes and benefits through integrated Ayushman Bharat information.',
      color: 'text-orange-500'
    },
    {
      icon: Smartphone,
      title: 'Smart Triage System',
      description: 'AI-powered assessment with color-coded urgency levels to help prioritize your healthcare needs.',
      color: 'text-purple-500'
    },
    {
      icon: Users,
      title: '24/7 Accessibility',
      description: 'Round-the-clock healthcare guidance and support, ensuring help is always available when needed.',
      color: 'text-indigo-500'
    }
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Healthcare Features
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            ArogyaAI combines cutting-edge AI technology with healthcare expertise to provide accessible, multilingual medical guidance for everyone.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm border border-gray-100">
              <CardContent className="p-8">
                <div className={`p-3 rounded-full bg-gray-50 w-fit mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`h-8 w-8 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;