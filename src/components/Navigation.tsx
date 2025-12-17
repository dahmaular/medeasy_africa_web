import { useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { Button } from './Button';
import { useTheme } from '../contexts/ThemeContext';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { label: 'Home', page: 'home' },
    { label: 'About', page: 'about' },
    { label: 'Services', page: 'services' },
    { label: 'Team', page: 'team' },
    { label: 'Pricing', page: 'pricing' },
    { label: 'News', page: 'news' },
    { label: 'Contact', page: 'contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background-surface dark:bg-gray-900 bg-opacity-95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <img
              src="/medeasy_logo_png_black.png"
              alt="MedEasy Africa Logo"
              className="h-12 w-auto transition-transform duration-normal group-hover:scale-105"
            />
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`font-body text-body font-medium transition-all duration-fast relative group ${
                  currentPage === item.page
                    ? 'text-primary-deepGreen'
                    : 'text-text-muted hover:text-primary-green'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-deepGreen transition-all duration-normal ${
                  currentPage === item.page ? 'w-full' : 'group-hover:w-full'
                }`}></span>
              </button>
            ))}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-background-muted dark:hover:bg-gray-700 transition-colors duration-fast"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-text-muted" />
              ) : (
                <Sun className="w-5 h-5 text-text-muted" />
              )}
            </button>
            <Button
              onClick={() => onNavigate('provider-signup')}
              variant="secondary"
            >
              Join as Provider
            </Button>
            <Button onClick={() => onNavigate('request')}>
              Request Service
            </Button>
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-background-muted dark:hover:bg-gray-700 transition-colors duration-fast"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-text-muted" />
              ) : (
                <Sun className="w-5 h-5 text-text-muted" />
              )}
            </button>
            <button
              className="min-w-[44px] min-h-[44px] flex items-center justify-center"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-primary-deepGreen" />
              ) : (
                <Menu className="w-6 h-6 text-primary-deepGreen" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-background-surface dark:bg-gray-900 border-t border-background-muted dark:border-gray-700 animate-slideInDown">
          <div className="px-4 py-6 space-y-4">
            {navItems.map((item, index) => (
              <button
                key={item.page}
                onClick={() => {
                  onNavigate(item.page);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left font-body text-body-lg font-medium transition-all duration-fast py-2 hover:translate-x-2 ${
                  currentPage === item.page
                    ? 'text-primary-deepGreen'
                    : 'text-text-muted hover:text-primary-green'
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {item.label}
              </button>
            ))}
            <Button
              onClick={() => {
                onNavigate('provider-signup');
                setIsMenuOpen(false);
              }}
              variant="secondary"
              className="w-full"
            >
              Join as Provider
            </Button>
            <Button
              onClick={() => {
                onNavigate('request');
                setIsMenuOpen(false);
              }}
              className="w-full"
            >
              Request Service
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
