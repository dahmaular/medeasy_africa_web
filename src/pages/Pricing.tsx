import { Check, Heart } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface PricingProps {
  onNavigate: (page: string) => void;
}

export function Pricing({ onNavigate }: PricingProps) {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const plans = [
    {
      name: 'Pay Per Visit',
      price: '5,000',
      currency: 'NGN',
      period: 'per visit',
      description: 'Flexible pricing for one-time services',
      features: [
        'Single consultation or visit',
        'Professional healthcare provider',
        'Basic health assessment',
        'Digital health records',
        'Follow-up via phone',
      ],
      badge: null,
      popular: false,
    },
    {
      name: 'Family Care',
      price: '25,000',
      currency: 'NGN',
      period: 'per month',
      description: 'Comprehensive care for your entire family',
      features: [
        'Unlimited telemedicine consultations',
        '4 home visits per month',
        'Priority scheduling',
        'Family health dashboard',
        'Medication management',
        'Health monitoring',
        '24/7 emergency support',
        'Quarterly wellness checks',
      ],
      badge: 'Most Popular',
      popular: true,
    },
    {
      name: 'Community',
      price: 'Custom',
      currency: '',
      period: '',
      description: 'Tailored programs for organizations',
      features: [
        'Custom health programs',
        'On-site health screenings',
        'Wellness workshops',
        'Vaccination drives',
        'Health education',
        'Dedicated care coordinator',
        'Monthly reporting',
        'Flexible scheduling',
      ],
      badge: 'Enterprise',
      popular: false,
    },
  ];

  return (
    <div className="pt-20 bg-background-page dark:bg-gray-900">
      <section className="py-section bg-gradient-hero dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-h1 text-text-primary dark:text-white mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 max-w-4xl mx-auto">
            Quality healthcare that fits your budget. No hidden fees, no
            surprises.
          </p>
        </div>
      </section>

      <section ref={ref} className="py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`transition-all duration-slow ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Card
                  variant={plan.popular ? 'default' : 'glass'}
                  hover={false}
                  className={`h-full flex flex-col ${
                    plan.popular
                      ? 'border-2 border-primary-mint shadow-glow scale-105'
                      : ''
                  }`}
                >
                  {plan.badge && (
                    <div className="mb-4">
                      <Badge variant={plan.popular ? 'success' : 'neutral'}>
                        {plan.badge}
                      </Badge>
                    </div>
                  )}

                  <h3 className="font-heading font-bold text-h3 text-text-primary dark:text-white mb-2">
                    {plan.name}
                  </h3>

                  <p className="font-body text-body text-text-secondary dark:text-gray-300 mb-6">
                    {plan.description}
                  </p>

                  <div className="mb-8">
                    {plan.currency ? (
                      <>
                        <div className="flex items-baseline gap-2">
                          <span className="font-heading font-bold text-5xl text-primary-deepTeal dark:text-white">
                            {plan.price}
                          </span>
                          <span className="font-body text-body-lg text-text-muted dark:text-gray-400">
                            {plan.currency}
                          </span>
                        </div>
                        <div className="font-body text-body text-text-muted dark:text-gray-400 mt-1">
                          {plan.period}
                        </div>
                      </>
                    ) : (
                      <div className="font-heading font-bold text-5xl text-primary-deepTeal dark:text-white">
                        {plan.price}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-semantic-success flex-shrink-0 mt-0.5" />
                        <span className="font-body text-body text-text-secondary dark:text-gray-300">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={() => onNavigate('request')}
                    variant={plan.popular ? 'primary' : 'secondary'}
                    className="w-full"
                  >
                    {plan.name === 'Community' ? 'Contact Us' : 'Get Started'}
                  </Button>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-section bg-background-surface dark:bg-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="w-16 h-16 text-primary-aqua dark:text-gray-400 mx-auto mb-6" />
          <h2 className="font-heading font-bold text-h2 text-text-primary dark:text-white mb-6">
            Payment Options
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div>
              <h3 className="font-heading font-semibold text-h4 text-text-primary dark:text-white mb-3">
                Mobile Money
              </h3>
              <p className="font-body text-body text-text-secondary dark:text-gray-300">
                M-Pesa, Airtel Money, MTN Mobile Money, and other local payment
                platforms.
              </p>
            </div>
            <div>
              <h3 className="font-heading font-semibold text-h4 text-text-primary dark:text-white mb-3">
                Insurance
              </h3>
              <p className="font-body text-body text-text-secondary dark:text-gray-300">
                We work with major insurance providers. Direct billing
                available for most plans.
              </p>
            </div>
            <div>
              <h3 className="font-heading font-semibold text-h4 text-text-primary dark:text-white mb-3">
                Flexible Plans
              </h3>
              <p className="font-body text-body text-text-secondary dark:text-gray-300">
                Payment plans available for ongoing care. Speak to our team for
                custom arrangements.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-section bg-gradient-cta dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-h2 text-text-onPrimary dark:text-white mb-6">
            Have Questions About Pricing?
          </h2>
          <p className="font-body text-body-lg text-text-onPrimary dark:text-gray-200 opacity-95 mb-8">
            Our team is here to help you find the right plan for your needs and
            budget.
          </p>
          <Button
            onClick={() => onNavigate('contact')}
            className="bg-background-surface dark:bg-gray-700 text-primary-deepTeal dark:text-white"
          >
            Contact Our Team
          </Button>
        </div>
      </section>
    </div>
  );
}
