import { Heart, Stethoscope, Activity, Pill, Droplet, Thermometer } from 'lucide-react';
import { Button } from './Button';
import { useParallax } from '../hooks/useParallax';

interface HeroProps {
  onNavigate: (page: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const parallaxOffset = useParallax(0.3);

  const floatingIcons = [
    { Icon: Heart, delay: '0s', top: '20%', left: '10%' },
    { Icon: Stethoscope, delay: '1s', top: '60%', left: '15%' },
    { Icon: Activity, delay: '2s', top: '30%', right: '12%' },
    { Icon: Pill, delay: '0.5s', top: '70%', right: '18%' },
    { Icon: Droplet, delay: '1.5s', top: '50%', left: '8%' },
    { Icon: Thermometer, delay: '2.5s', top: '80%', right: '10%' },
  ];

  return (
    <section className="relative min-h-screen bg-gradient-hero dark:bg-gradient-to-b dark:from-gray-900 dark:to-gray-800 overflow-hidden flex items-center pt-20">
      <div className="absolute inset-0 pointer-events-none">
        {floatingIcons.map(({ Icon, delay, ...position }, index) => (
          <div
            key={index}
            className="absolute opacity-10"
            style={{
              ...position,
              animationDelay: delay,
            }}
          >
            <Icon
              className="w-12 h-12 md:w-16 md:h-16 text-primary-green animate-float"
              strokeWidth={1.5}
            />
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-section relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left space-y-8">
            <div className="inline-block">
              <span className="inline-flex items-center px-4 py-2 rounded-round bg-primary-lightGreen bg-opacity-20 dark:bg-primary-deepGreen dark:bg-opacity-30 text-primary-deepGreen dark:text-primary-lightGreen font-heading font-semibold text-body-sm tracking-wide">
                Healthcare Reimagined for Africa
              </span>
            </div>

            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-h1 text-text-primary dark:text-white leading-tight tracking-tight">
              Compassionate Care{' '}
              <span className="text-primary-green dark:text-primary-lightGreen">At Your Doorstep</span>
            </h1>

            <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 max-w-2xl mx-auto lg:mx-0">
              Experience world-class healthcare from the comfort of your home.
              MedEasy Africa brings licensed medical professionals, telemedicine,
              and wellness support directly to communities across the continent.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button onClick={() => onNavigate('request')}>
                Request Service Now
              </Button>
              <Button
                variant="secondary"
                onClick={() => onNavigate('services')}
              >
                Explore Services
              </Button>
            </div>

            <div className="flex flex-wrap gap-8 justify-center lg:justify-start pt-6">
              <div className="text-center lg:text-left transform transition-all duration-normal hover:scale-110 hover:-translate-y-2 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                <div className="font-heading font-bold text-h3 text-black dark:text-white animate-pulse">
                  50K+
                </div>
                <div className="font-body text-body text-black dark:text-gray-300">
                  Lives Impacted
                </div>
              </div>
              <div className="text-center lg:text-left transform transition-all duration-normal hover:scale-110 hover:-translate-y-2 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                <div className="font-heading font-bold text-h3 text-black dark:text-white animate-pulse" style={{ animationDelay: '0.5s' }}>
                  500+
                </div>
                <div className="font-body text-body text-black dark:text-gray-300">
                  Healthcare Professionals
                </div>
              </div>
              <div className="text-center lg:text-left transform transition-all duration-normal hover:scale-110 hover:-translate-y-2 animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
                <div className="font-heading font-bold text-h3 text-black dark:text-white animate-pulse" style={{ animationDelay: '1s' }}>
                  6
                </div>
                <div className="font-body text-body text-black dark:text-gray-300">
                  Countries
                </div>
              </div>
            </div>
          </div>

          <div
            className="relative hidden lg:block"
            style={{ transform: `translateY(${parallaxOffset}px)` }}
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-cta rounded-full opacity-10 blur-3xl animate-pulse"></div>
              <div className="relative w-full h-full rounded-lg overflow-hidden shadow-glow">
                <img
                  src="/image.png"
                  alt="Healthcare professional providing compassionate care to patient at home"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-deepGreen/20 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background-page to-transparent"></div>
    </section>
  );
}
