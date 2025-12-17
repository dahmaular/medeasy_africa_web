import {
  Home,
  Video,
  Heart,
  Users,
  Stethoscope,
  Check,
} from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export function Services({ onNavigate }: ServicesProps) {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const services = [
    {
      icon: Home,
      title: 'Home-Based Healthcare',
      description:
        'Professional medical care delivered in the comfort and safety of your home.',
      features: [
        'Chronic disease management',
        'Diabetes & hypertension support',
        'Cardiac risk evaluation',
        'Home nursing & physiotherapy',
        'Medication review & adherence support',
        'Elderly & mobility-limited care',
      ],
      badge: 'Most Popular',
      color: 'bg-primary-aqua',
    },
    {
      icon: Heart,
      title: "Women's Health",
      description:
        'Comprehensive healthcare services tailored for women at every life stage.',
      features: [
        'Reproductive & sexual wellness',
        'Fertility and antenatal support',
        'Menstrual & hormonal health',
        'Breast health assessment',
        'Postpartum & newborn guidance',
        'Health education for girls & women',
      ],
      badge: 'Specialized Care',
      color: 'bg-semantic-danger',
    },
    {
      icon: Video,
      title: 'Telemedicine',
      description:
        'Connect with licensed doctors remotely for consultations and health support.',
      features: [
        'On-demand doctor access',
        'Mental health first-line support',
        'Virtual triage',
        'Health counselling & nutrition guidance',
      ],
      badge: 'Quick Access',
      color: 'bg-semantic-info',
    },
    {
      icon: Users,
      title: 'Community Support',
      description:
        'Building a supportive health community with resources and peer connections.',
      features: [
        'Anonymous peer community',
        'Daily health videos',
        'Voice-guided health tips',
      ],
      badge: 'Community',
      color: 'bg-semantic-success',
    },
  ];

  return (
    <div className="pt-20 bg-background-page dark:bg-gray-900">
      <section className="py-section bg-gradient-hero dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-h1 text-text-primary dark:text-white mb-6">
            Our Services
          </h1>
          <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Comprehensive healthcare solutions delivered with compassion,
            expertise, and a commitment to your wellbeing.
          </p>
        </div>
      </section>

      <section ref={ref} className="py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className={`transition-all duration-slow ${
                    isVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <Card variant="glass" className="h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`w-16 h-16 ${service.color} rounded-md flex items-center justify-center transition-all duration-normal group-hover:scale-110 group-hover:rotate-6`}
                      >
                        <Icon className="w-8 h-8 text-text-onPrimary transition-transform duration-normal group-hover:scale-110" />
                      </div>
                      <Badge variant="neutral">{service.badge}</Badge>
                    </div>

                    <h3 className="font-heading font-semibold text-h3 text-text-primary dark:text-white mb-3">
                      {service.title}
                    </h3>

                    <p className="font-body text-body text-text-secondary dark:text-gray-300 mb-6">
                      {service.description}
                    </p>

                    <div className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3 group/item hover:translate-x-1 transition-transform duration-fast">
                          <Check className="w-5 h-5 text-semantic-success flex-shrink-0 mt-0.5 group-hover/item:scale-125 transition-transform duration-fast" />
                          <span className="font-body text-body text-text-secondary dark:text-gray-300">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-section bg-primary-deepTeal dark:bg-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Stethoscope className="w-20 h-20 text-primary-mint dark:text-gray-400 mx-auto mb-6 opacity-80" />
          <h2 className="font-heading font-bold text-h2 text-gray-900 dark:text-white mb-6">
            Need a Service?
          </h2>
          <p className="font-body text-body-lg text-gray-900 dark:text-gray-200 opacity-95 mb-8 max-w-3xl mx-auto">
            Our team is ready to provide the care you need. Request a service
            now or speak with our care coordinators to find the right solution
            for your health needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => onNavigate('request')}
              className="bg-background-surface dark:bg-gray-700 text-primary-deepTeal dark:text-white"
            >
              Request Service
            </Button>
            <Button
              variant="secondary"
              onClick={() => onNavigate('contact')}
              className="border-background-surface dark:border-gray-600 text-background-surface dark:text-gray-200"
            >
              Talk to Care Team
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
