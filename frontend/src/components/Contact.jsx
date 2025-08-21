import React, { useState } from 'react';
import { MessageCircle, Mail, Instagram, MapPin, Send, CheckCircle } from 'lucide-react';
import { contactInfo } from '../mockData';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    contact: '',
    platform: '',
    objective: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds (mock)
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        company: '',
        contact: '',
        platform: '',
        objective: ''
      });
    }, 3000);
  };

  const openWhatsApp = () => {
    console.log('Opening WhatsApp...');
  };

  return (
    <section id="contact" className="py-24 bg-lime-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'var(--font-serif)' }}>
            Démarrons Votre Projet
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Audit gratuit : 3 idées concrètes de visuels + 1 exemple offert
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'var(--font-serif)' }}>
              Audit Gratuit - 5 Minutes
            </h3>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Nom *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent transition-all"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    Entreprise *
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    required
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent transition-all"
                    placeholder="Nom de votre entreprise"
                  />
                </div>

                <div>
                  <label htmlFor="contact" className="block text-sm font-medium text-gray-700 mb-2">
                    WhatsApp / Email *
                  </label>
                  <input
                    type="text"
                    id="contact"
                    name="contact"
                    required
                    value={formData.contact}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent transition-all"
                    placeholder="+509 XXXX XXXX ou email@exemple.com"
                  />
                </div>

                <div>
                  <label htmlFor="platform" className="block text-sm font-medium text-gray-700 mb-2">
                    Réseau Prioritaire
                  </label>
                  <select
                    id="platform"
                    name="platform"
                    value={formData.platform}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent transition-all"
                  >
                    <option value="">Choisir une plateforme</option>
                    <option value="instagram">Instagram</option>
                    <option value="facebook">Facebook</option>
                    <option value="email">Email Marketing</option>
                    <option value="print">Supports Print</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="objective" className="block text-sm font-medium text-gray-700 mb-2">
                    Objectif Principal
                  </label>
                  <textarea
                    id="objective"
                    name="objective"
                    rows={4}
                    value={formData.objective}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent transition-all resize-none"
                    placeholder="Décrivez brièvement votre objectif principal..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gray-900 text-white px-6 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-all duration-200 hover:transform hover:-translate-y-0.5 flex items-center justify-center"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Recevoir mon audit gratuit
                </button>
              </form>
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h4 className="text-xl font-bold text-gray-900 mb-2">Merci !</h4>
                <p className="text-gray-600">
                  Votre demande d'audit a été envoyée. Nous vous répondrons dans les 24h.
                </p>
              </div>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'var(--font-serif)' }}>
                Contactez-Nous Directement
              </h3>

              <div className="space-y-6">
                <div className="flex items-center group cursor-pointer" onClick={openWhatsApp}>
                  <div className="w-12 h-12 bg-green-500 text-white rounded-lg flex items-center justify-center mr-4 group-hover:bg-green-600 transition-colors">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">WhatsApp</p>
                    <p className="text-gray-600">{contactInfo.whatsapp}</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-500 text-white rounded-lg flex items-center justify-center mr-4">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <p className="text-gray-600">{contactInfo.email}</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-pink-500 text-white rounded-lg flex items-center justify-center mr-4">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Instagram</p>
                    <p className="text-gray-600">{contactInfo.instagram}</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-500 text-white rounded-lg flex items-center justify-center mr-4">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Localisation</p>
                    <p className="text-gray-600">{contactInfo.location}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h4 className="text-lg font-bold text-gray-900 mb-4">Horaires de Réponse</h4>
              <ul className="space-y-2 text-gray-600">
                <li><strong>WhatsApp:</strong> Réponse immédiate (8h-20h)</li>
                <li><strong>Email:</strong> Réponse sous 24h maximum</li>
                <li><strong>Audit gratuit:</strong> Livraison sous 48h</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;