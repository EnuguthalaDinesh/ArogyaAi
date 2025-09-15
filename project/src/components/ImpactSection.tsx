import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Target, Globe, TrendingUp, Heart, MapPin } from 'lucide-react';

const ImpactSection: React.FC = () => {
  const impactCards = [
    {
      icon: Users,
      title: 'Accessibility',
      description: 'Breaking language barriers to make healthcare accessible to millions across India',
      stat: '6+ Languages',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Target,
      title: 'Early Diagnosis',
      description: 'AI-powered triage helps identify urgent cases early, potentially saving lives',
      stat: '24/7 Available',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Globe,
      title: 'Rural-First Design',
      description: 'Optimized for low-bandwidth environments to serve remote and rural communities',
      stat: 'Low-Bandwidth',
      color: 'from-teal-500 to-teal-600'
    },
    {
      icon: TrendingUp,
      title: 'Scalable Solution',
      description: 'Cloud-based architecture capable of serving millions of users simultaneously',
      stat: 'Infinitely Scalable',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const stats = [
    { number: '1.4B+', label: 'People Served', icon: Users },
    { number: '6+', label: 'Languages', icon: Globe },
    { number: '24/7', label: 'Availability', icon: Heart },
    { number: '100%', label: 'Free Access', icon: MapPin }
  ];

  return (
    <section id="impact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Making Healthcare Impact
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            ArogyaAI is designed to democratize healthcare access and create meaningful impact across India's diverse population.
          </p>
        </div>

        {/* Impact Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {impactCards.map((card, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${card.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <card.icon className="h-8 w-8 text-white" />
                </div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {card.title}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold text-white bg-gradient-to-r ${card.color}`}>
                    {card.stat}
                  </span>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Statistics */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Our Reach & Impact
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="mb-4">
                  <stat.icon className="h-8 w-8 text-blue-500 mx-auto" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;