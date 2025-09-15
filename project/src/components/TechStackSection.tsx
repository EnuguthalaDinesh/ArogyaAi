import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

const TechStackSection: React.FC = () => {
  const technologies = [
    {
      name: 'React',
      description: 'Modern frontend framework',
      logo: '⚛️',
      color: 'from-blue-400 to-blue-600'
    },
    {
      name: 'TailwindCSS',
      description: 'Utility-first CSS framework',
      logo: '🎨',
      color: 'from-cyan-400 to-cyan-600'
    },
    {
      name: 'FastAPI',
      description: 'High-performance Python API',
      logo: '🚀',
      color: 'from-green-400 to-green-600'
    },
    {
      name: 'Firebase',
      description: 'Real-time database & auth',
      logo: '🔥',
      color: 'from-yellow-400 to-orange-600'
    },
    {
      name: 'Google Maps API',
      description: 'Location-based services',
      logo: '🗺️',
      color: 'from-red-400 to-red-600'
    },
    {
      name: 'Whisper AI',
      description: 'Speech recognition',
      logo: '🎤',
      color: 'from-purple-400 to-purple-600'
    }
  ];

  return (
    <section id="tech-stack" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Built with Modern Technology
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            ArogyaAI leverages cutting-edge technologies to deliver fast, reliable, and scalable healthcare assistance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologies.map((tech, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${tech.color} flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300`}>
                  {tech.logo}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {tech.name}
                </h3>
                <p className="text-gray-600">
                  {tech.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;