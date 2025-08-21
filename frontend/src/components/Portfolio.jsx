import React from 'react';
import { ArrowRight, Target, Lightbulb, TrendingUp } from 'lucide-react';
import { portfolioData } from '../mockData';

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 bg-lime-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'var(--font-serif)' }}>
            Portfolio & Résultats
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez comment nous avons aidé nos clients à révéler leur image et construire leur influence
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {portfolioData.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:transform hover:-translate-y-1"
            >
              {/* Project Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'var(--font-serif)' }}>
                    {project.title}
                  </h3>
                  <span className="inline-block bg-lime-200 text-gray-800 text-sm font-medium px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Details */}
              <div className="space-y-4">
                <div className="flex items-start">
                  <Target className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Objectif</h4>
                    <p className="text-gray-600">{project.objective}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Lightbulb className="w-5 h-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Solution</h4>
                    <p className="text-gray-600">{project.solution}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <TrendingUp className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Résultat</h4>
                    <p className="text-gray-600 font-medium">{project.result}</p>
                  </div>
                </div>
              </div>

              {/* View Project Button */}
              <button className="mt-6 flex items-center text-gray-900 font-semibold hover:text-gray-700 transition-colors group">
                Voir le projet
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-white rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
              Notre Process Simple
            </h3>
            <p className="text-lg text-gray-600">
              Un processus éprouvé pour des résultats garantis
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { step: 1, title: "Brief express", description: "WhatsApp / formulaire 3 min" },
              { step: 2, title: "Proposition & devis", description: "Clairs, sans surprise" },
              { step: 3, title: "Design & révisions", description: "1–2 allers‑retours inclus" },
              { step: 4, title: "Livraison & publication", description: "Formats optimisés" },
              { step: 5, title: "Suivi", description: "Conseils + options d'abonnement" }
            ].map((process, index) => (
              <div key={index} className="text-center relative">
                <div className="w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {process.step}
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{process.title}</h4>
                <p className="text-sm text-gray-600">{process.description}</p>
                
                {/* Arrow for desktop */}
                {index < 4 && (
                  <ArrowRight className="hidden md:block absolute top-6 -right-3 w-6 h-6 text-gray-400" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;