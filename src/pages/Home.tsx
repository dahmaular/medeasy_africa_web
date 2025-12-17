import { Hero } from '../components/Hero';
import { Home as HomeIcon, Video, Heart, Users, Phone, Calendar, UserCheck, CheckCircle, ChevronLeft, ChevronRight, Star, Target, Eye, Award, MapPin, TrendingUp } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useScrollAnimation, useCountUp } from '../hooks/useScrollAnimation';
import { useState, useEffect } from 'react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <div className="overflow-x-hidden">
      <Hero onNavigate={onNavigate} />
      <MissionSection />
      <ServicesGrid onNavigate={onNavigate} />
      <Timeline />
      <ImpactMetrics />
      <Testimonials />
      <CTABanner onNavigate={onNavigate} />
    </div>
  );
}

function MissionSection() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section ref={ref} className="py-section bg-background-surface dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div
            className={`transition-all duration-slow ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-cta opacity-10 rounded-lg blur-xl"></div>
              <div className="relative bg-gradient-glass backdrop-blur-glass rounded-lg p-8 border border-primary-mint border-opacity-20">
                <div className="aspect-square rounded-lg bg-gradient-hero flex items-center justify-center">
                  <Target className="w-32 h-32 text-primary-aqua opacity-80" />
                </div>
              </div>
            </div>
          </div>

          <div
            className={`space-y-8 transition-all duration-slow ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <div>
              <h2 className="font-heading font-bold text-h2 text-text-primary dark:text-white mb-4">
                Our Mission
              </h2>
              <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 leading-relaxed">
                To revolutionize healthcare accessibility across Africa by
                bringing world-class medical services directly to communities,
                ensuring dignity, compassion, and excellence in every
                interaction.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-cta rounded-md flex items-center justify-center">
                  <Eye className="w-6 h-6 text-text-onPrimary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-h4 text-text-primary dark:text-white mb-2">
                    Our Vision
                  </h3>
                  <p className="font-body text-body text-text-secondary dark:text-gray-300">
                    A continent where quality healthcare is not a privilege but
                    a fundamental right accessible to every African family.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-cta rounded-md flex items-center justify-center">
                  <Award className="w-6 h-6 text-text-onPrimary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-h4 text-text-primary dark:text-white mb-2">
                    Our Values
                  </h3>
                  <p className="font-body text-body text-text-secondary dark:text-gray-300">
                    Compassion, Excellence, Accessibility, Innovation, and
                    Community-first healthcare delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesGrid({ onNavigate }: { onNavigate: (page: string) => void }) {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const services = [
    {
      icon: HomeIcon,
      title: 'Home Healthcare',
      description:
        'Licensed nurses and caregivers providing medical care, wound care, medication management, and daily assistance in your home.',
      color: 'text-primary-aqua',
    },
    {
      icon: Video,
      title: 'Telemedicine',
      description:
        'Connect with certified doctors via video consultation. Get diagnoses, prescriptions, and follow-ups without leaving home.',
      color: 'text-semantic-info',
    },
    {
      icon: Heart,
      title: "Women's Health",
      description:
        'Specialized maternal care, prenatal visits, postnatal support, family planning, and reproductive health services.',
      color: 'text-semantic-danger',
    },
    {
      icon: Users,
      title: 'Community Wellness',
      description:
        'Health screenings, vaccination drives, nutrition workshops, and preventive care programs for communities.',
      color: 'text-semantic-success',
    },
  ];

  return (
    <section ref={ref} className="py-section bg-background-page dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-h2 text-text-primary dark:text-white mb-4">
            Our Services
          </h2>
          <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive healthcare solutions designed for African communities,
            delivered with compassion and excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
                <Card
                  variant="glass"
                  className="h-full border-2 border-primary-mint border-opacity-20 group"
                >
                  <div
                    className={`w-16 h-16 bg-gradient-cta rounded-md flex items-center justify-center mb-6 transition-transform duration-normal group-hover:scale-110`}
                  >
                    <Icon className="w-8 h-8 text-text-onPrimary" />
                  </div>
                  <h3 className="font-heading font-semibold text-h4 text-text-primary dark:text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="font-body text-body text-text-secondary dark:text-gray-300 leading-relaxed">
                    {service.description}
                  </p>
                </Card>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => onNavigate('services')}
            className="font-heading font-semibold text-body-lg text-primary-aqua dark:text-gray-300 hover:text-primary-deepTeal dark:hover:text-white transition-colors duration-fast inline-flex items-center gap-2 group"
          >
            View All Services
            <span className="transform transition-transform duration-fast group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const { ref, isVisible } = useScrollAnimation(0.3);
  const [activeStep, setActiveStep] = useState(-1);

  const steps = [
    {
      icon: Phone,
      title: 'Request Service',
      description: 'Call us or book online through our platform.',
    },
    {
      icon: Calendar,
      title: 'Schedule Appointment',
      description: 'Choose a convenient time that works for you.',
    },
    {
      icon: UserCheck,
      title: 'Professional Assigned',
      description: 'A qualified healthcare provider is matched to your needs.',
    },
    {
      icon: HomeIcon,
      title: 'Service Delivered',
      description: 'Receive care at your home or via telemedicine.',
    },
    {
      icon: CheckCircle,
      title: 'Follow-up Care',
      description: 'Continuous support and monitoring for your health.',
    },
  ];

  useEffect(() => {
    if (isVisible) {
      steps.forEach((_, index) => {
        setTimeout(() => {
          setActiveStep(index);
        }, index * 400);
      });
    }
  }, [isVisible]);

  return (
    <section ref={ref} className="py-section bg-background-surface dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-h2 text-text-primary dark:text-white mb-4">
            How It Works
          </h2>
          <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 max-w-3xl mx-auto">
            Getting quality healthcare is simple with MEDEasy Africa. Follow
            these easy steps.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-background-muted transform -translate-x-1/2">
            <div
              className="bg-gradient-cta transition-all duration-slow ease-standard"
              style={{
                height: isVisible
                  ? `${((activeStep + 1) / steps.length) * 100}%`
                  : '0%',
              }}
            ></div>
          </div>

          <div className="space-y-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index <= activeStep;
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex items-center ${
                    isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } flex-col gap-8`}
                >
                  <div
                    className={`w-full lg:w-5/12 transition-all duration-slow ${
                      isActive
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-0 ' +
                          (isLeft ? '-translate-x-8' : 'translate-x-8')
                    }`}
                  >
                    <div
                      className={`bg-background-surface dark:bg-gray-700 rounded-lg p-6 shadow-sm border-2 ${
                        isActive
                          ? 'border-primary-mint shadow-glow'
                          : 'border-background-muted dark:border-gray-600'
                      } transition-all duration-normal`}
                    >
                      <div className="flex items-center gap-4 mb-3">
                        <div
                          className={`w-12 h-12 rounded-md flex items-center justify-center transition-all duration-normal ${
                            isActive
                              ? 'bg-gradient-cta scale-110'
                              : 'bg-background-muted dark:bg-gray-600'
                          }`}
                        >
                          <Icon
                            className={`w-6 h-6 ${
                              isActive
                                ? 'text-text-onPrimary'
                                : 'text-text-muted dark:text-gray-400'
                            }`}
                          />
                        </div>
                        <span
                          className={`font-heading font-bold text-h3 ${
                            isActive
                              ? 'text-primary-aqua dark:text-white'
                              : 'text-text-muted dark:text-gray-400'
                          }`}
                        >
                          {index + 1}
                        </span>
                      </div>
                      <h3 className="font-heading font-semibold text-h4 text-text-primary dark:text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="font-body text-body text-text-secondary dark:text-gray-300">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <div className="hidden lg:flex w-2/12 justify-center">
                    <div
                      className={`w-6 h-6 rounded-full border-4 border-background-surface transition-all duration-normal ${
                        isActive
                          ? 'bg-gradient-cta scale-125 shadow-glow'
                          : 'bg-background-muted'
                      }`}
                    ></div>
                  </div>

                  <div className="hidden lg:block w-5/12"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ImpactMetrics() {
  const { ref, isVisible } = useScrollAnimation(0.3);

  const metrics = [
    {
      icon: Users,
      value: 50000,
      suffix: '+',
      label: 'Lives Impacted',
      color: 'text-primary-aqua',
    },
    {
      icon: MapPin,
      value: 6,
      suffix: '',
      label: 'Countries Served',
      color: 'text-semantic-info',
    },
    {
      icon: Award,
      value: 98,
      suffix: '%',
      label: 'Satisfaction Rate',
      color: 'text-semantic-success',
    },
    {
      icon: TrendingUp,
      value: 24,
      suffix: '/7',
      label: 'Support Available',
      color: 'text-semantic-warning',
    },
  ];

  return (
    <section ref={ref} className="py-section bg-primary-deepTeal dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-h2 text-gray-900 dark:text-white mb-4">
            Our Impact Across Africa
          </h2>
          <p className="font-body text-body-lg text-gray-900 dark:text-gray-200 opacity-90 max-w-3xl mx-auto">
            Every number represents a life touched, a family supported, and a
            community strengthened.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            const count = useCountUp(metric.value, 2000, isVisible);

            return (
              <div
                key={index}
                className={`text-center transition-all duration-slow ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-primary-mint dark:bg-gray-700 bg-opacity-20 rounded-md flex items-center justify-center">
                    <Icon className={`w-8 h-8 ${metric.color} dark:text-gray-400`} />
                  </div>
                </div>
                <div className="font-heading font-bold text-5xl text-gray-900 dark:text-white mb-2">
                  {count.toLocaleString()}
                  {metric.suffix}
                </div>
                <div className="font-body text-body text-gray-900 dark:text-gray-300 opacity-80">
                  {metric.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      name: 'Amina Okonkwo',
      location: 'Lagos, Nigeria',
      role: 'New Mother',
      rating: 5,
      text: 'MEDEasy Africa was a blessing during my pregnancy. The nurses were professional, caring, and always available. I felt safe knowing expert care was just a call away.',
      avatar: 'A',
    },
    {
      name: 'David Kamau',
      location: 'Nairobi, Kenya',
      role: 'Family Caregiver',
      rating: 5,
      text: 'Taking care of my elderly father became manageable with MEDEasy. The home healthcare service is exceptional, and the telemedicine consultations saved us multiple trips to the hospital.',
      avatar: 'D',
    },
    {
      name: 'Grace Mensah',
      location: 'Accra, Ghana',
      role: 'Business Owner',
      rating: 5,
      text: 'As a busy entrepreneur, MEDEasy telemedicine is perfect. I can consult with doctors during my work day without disrupting my schedule. The service is efficient and affordable.',
      avatar: 'G',
    },
    {
      name: 'Ibrahim Diallo',
      location: 'Dakar, Senegal',
      role: 'Community Leader',
      rating: 5,
      text: "MEDEasy's community wellness programs brought health screenings to our village. Many people discovered health issues early. This service is transforming healthcare access in rural areas.",
      avatar: 'I',
    },
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-section bg-gradient-hero dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-h2 text-text-primary dark:text-white mb-4">
            What Our Patients Say
          </h2>
          <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 max-w-3xl mx-auto">
            Real stories from real people whose lives have been touched by
            compassionate care.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-slow ease-standard"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <Card variant="glass" hover={false} className="p-8">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-20 h-20 rounded-full bg-gradient-cta flex items-center justify-center text-text-onPrimary font-heading font-bold text-h3 mb-6 ring-4 ring-primary-mint ring-opacity-20">
                        {testimonial.avatar}
                      </div>

                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 fill-semantic-warning text-semantic-warning"
                          />
                        ))}
                      </div>

                      <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 italic mb-6 leading-relaxed">
                        "{testimonial.text}"
                      </p>

                      <div>
                        <div className="font-heading font-semibold text-h4 text-text-primary dark:text-white">
                          {testimonial.name}
                        </div>
                        <div className="font-body text-body text-text-muted dark:text-gray-400">
                          {testimonial.role}
                        </div>
                        <div className="font-body text-body-sm text-primary-aqua dark:text-gray-300">
                          {testimonial.location}
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 w-12 h-12 rounded-full bg-background-surface dark:bg-gray-700 shadow-md flex items-center justify-center hover:shadow-glow transition-all duration-normal hover:scale-110"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-primary-deepTeal dark:text-white" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 w-12 h-12 rounded-full bg-background-surface dark:bg-gray-700 shadow-md flex items-center justify-center hover:shadow-glow transition-all duration-normal hover:scale-110"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-primary-deepTeal dark:text-white" />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setCurrentIndex(index);
                }}
                className={`h-2 rounded-full transition-all duration-normal ${
                  index === currentIndex
                    ? 'w-8 bg-gradient-cta'
                    : 'w-2 bg-background-muted dark:bg-gray-600 hover:bg-primary-mint dark:hover:bg-gray-500'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTABanner({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <section className="py-section bg-gradient-cta dark:bg-gray-800 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <Heart
          className="absolute top-10 left-10 w-24 h-24 animate-float"
          style={{ animationDelay: '0s' }}
        />
        <Phone
          className="absolute bottom-10 right-10 w-20 h-20 animate-float"
          style={{ animationDelay: '1s' }}
        />
        <Heart
          className="absolute top-1/2 right-1/4 w-16 h-16 animate-float"
          style={{ animationDelay: '2s' }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="font-heading font-bold text-h2 text-text-onPrimary dark:text-white mb-6">
          Ready to Experience Better Healthcare?
        </h2>
        <p className="font-body text-body-lg text-text-onPrimary dark:text-gray-200 opacity-95 mb-8 max-w-3xl mx-auto">
          Join thousands of families across Africa who trust MEDEasy for their
          healthcare needs. Quality care is just one call away.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => onNavigate('request')}
            className="bg-background-surface dark:bg-gray-700 text-primary-deepTeal dark:text-white hover:bg-opacity-90"
          >
            Request Service Now
          </Button>
          <Button
            variant="secondary"
            onClick={() => onNavigate('contact')}
            className="border-background-surface dark:border-gray-600 text-background-surface dark:text-gray-200 hover:bg-background-surface hover:bg-opacity-10"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
