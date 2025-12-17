import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-deepGreen dark:bg-gray-900 text-text-onPrimary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-section">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <img
                src="/medeasy_logo_png_black.png"
                alt="MedEasy Africa"
                className="h-12 w-auto"
              />
            </div>
            <p className="text-body text-text-onPrimary opacity-90 mb-6">
              Compassionate healthcare at your doorstep. Serving communities
              across Africa with dignity and excellence.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-primary-lightGreen bg-opacity-20 rounded-md flex items-center justify-center hover:bg-opacity-30 transition-all duration-fast"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary-lightGreen bg-opacity-20 rounded-md flex items-center justify-center hover:bg-opacity-30 transition-all duration-fast"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary-lightGreen bg-opacity-20 rounded-md flex items-center justify-center hover:bg-opacity-30 transition-all duration-fast"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary-lightGreen bg-opacity-20 rounded-md flex items-center justify-center hover:bg-opacity-30 transition-all duration-fast"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-h4 mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {['About', 'Services', 'Team', 'Pricing', 'Contact'].map(
                (item) => (
                  <li key={item}>
                    <button
                      onClick={() => onNavigate(item.toLowerCase())}
                      className="text-body text-text-onPrimary opacity-90 hover:opacity-100 hover:underline transition-opacity duration-fast"
                    >
                      {item}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-h4 mb-6">
              Services
            </h3>
            <ul className="space-y-3">
              <li className="text-body opacity-90">Home Healthcare</li>
              <li className="text-body opacity-90">Telemedicine</li>
              <li className="text-body opacity-90">Women's Health</li>
              <li className="text-body opacity-90">Community Wellness</li>
              <li className="text-body opacity-90">Emergency Care</li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-h4 mb-6">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-body opacity-90 break-words">
                  MEDEasy Africa HQ, PAULESI Innovation Center of Excellence, Ajibade Road, Ibadan, Oyo State, Nigeria
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-body opacity-90">+234 813 4730893</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div className="flex flex-col space-y-1">
                  <span className="text-body opacity-90 break-words">
                    getcare@medeasyafrica.com
                  </span>
                  <span className="text-body opacity-90 break-words">
                    contact@medeasyafrica.com
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-lightGreen border-opacity-20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-body-sm opacity-80">
              {currentYear} MedEasy Africa. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <button className="text-body-sm opacity-80 hover:opacity-100 transition-opacity duration-fast">
                Privacy Policy
              </button>
              <button className="text-body-sm opacity-80 hover:opacity-100 transition-opacity duration-fast">
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
