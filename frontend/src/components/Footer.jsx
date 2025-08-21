import React from 'react';
import { MessageCircle, Mail, Instagram, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
              OliLab
            </h3>
            <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
              Studio créatif jeune & ambitieux basé en Haïti avec une portée internationale. 
              Nous utilisons l'IA pour livrer plus vite, sans compromis sur la qualité.
            </p>
            <div className="flex space-x-4">
              <button className="w-10 h-10 bg-green-600 hover:bg-green-700 rounded-lg flex items-center justify-center transition-colors">
                <MessageCircle className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-colors">
                <Mail className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-pink-600 hover:bg-pink-700 rounded-lg flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('portfolio')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('process')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Process
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Branding & Design</li>
              <li>Social Media</li>
              <li>Email Marketing</li>
              <li>Audit Gratuit</li>
            </ul>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="border-t border-gray-800 pt-12 mt-12">
          <h4 className="text-2xl font-bold mb-8 text-center" style={{ fontFamily: 'var(--font-serif)' }}>
            Questions Fréquentes
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h5 className="font-semibold mb-2">Délais de livraison ?</h5>
              <p className="text-gray-300 text-sm">24–72h selon complexité du projet</p>
            </div>
            <div>
              <h5 className="font-semibold mb-2">Révisions incluses ?</h5>
              <p className="text-gray-300 text-sm">1–2 révisions incluses dans chaque projet</p>
            </div>
            <div>
              <h5 className="font-semibold mb-2">Formats de fichiers ?</h5>
              <p className="text-gray-300 text-sm">PNG/JPG + PDF, formats réseaux sociaux optimisés</p>
            </div>
            <div>
              <h5 className="font-semibold mb-2">Méthodes de paiement ?</h5>
              <p className="text-gray-300 text-sm">MonCash, NatCash, USD (à préciser)</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-12 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} OliLab. Tous droits réservés.
          </p>
          <div className="flex items-center mt-4 md:mt-0">
            <MapPin className="w-4 h-4 text-gray-400 mr-2" />
            <span className="text-gray-400 text-sm">Haïti & International</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;