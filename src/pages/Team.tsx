import { Award, Heart, Stethoscope, Brain, Mail, Linkedin } from 'lucide-react';
import { Card } from '../components/Card';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useState } from 'react';

export function Team() {
  const { ref, isVisible } = useScrollAnimation(0.2);
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation(0.2);
  const { ref: joinRef, isVisible: joinVisible } = useScrollAnimation(0.2);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const team = [
    {
      name: 'Dr. Costly Aderibigbe-Saba',
      country: 'Nigeria',
      role: 'Team Lead & Business Manager',
      credentials: 'Medical Doctor | MBA | MSc | 10+ years of leadership and administration',
      avatar: 'CA',
      image: '/costly_photo.jpg',
      color: 'bg-primary-aqua',
    },
    {
      name: 'Dr. Winny Clemence UWIDUTATSE',
      country: 'Rwanda',
      role: 'In-App Care Lead',
      credentials: 'Medical Doctor | 2 years of clinical experience',
      avatar: 'WU',
      image: '/winny copy.jpg',
      color: 'bg-semantic-info',
    },
    {
      name: 'Dr. Ines Nhimirimana',
      country: 'Burundi',
      role: 'Off-App Care Lead',
      credentials: 'Medical Doctor | 4 years of clinical experience',
      avatar: 'IN',
      image: '/ines copy.jpg',
      color: 'bg-semantic-success',
    },
    {
      name: 'Binta Jallow',
      country: 'The Gambia',
      role: 'Head of Nursing Services',
      credentials: 'Registered Nurse | 3 years of clinical experience',
      avatar: 'BJ',
      image: '/binta_.jpg',
      color: 'bg-semantic-warning',
    },
    {
      name: 'Iacane Bampoque',
      country: 'Guinea-Bissau',
      role: 'Marketing Lead',
      credentials: 'Nurse | 4 years of marketing & finance expertise',
      avatar: 'IB',
      image: '/lacane.jpg',
      color: 'bg-primary-deepTeal',
    },
    {
      name: 'Agnes Shimillimo',
      country: 'Zimbabwe',
      role: 'Product Officer',
      credentials: 'Nurse & Trained Product Manager | 1 year of product development experience',
      avatar: 'AS',
      image: '/agnes.jpg',
      color: 'bg-semantic-danger',
    },
  ];

  const stats = [
    {
      icon: Stethoscope,
      value: '500+',
      label: 'Medical Professionals',
    },
    {
      icon: Award,
      value: '98%',
      label: 'Certified & Licensed',
    },
    {
      icon: Heart,
      value: '15+',
      label: 'Years Combined Experience',
    },
    {
      icon: Brain,
      value: '12',
      label: 'Medical Specialties',
    },
  ];

  return (
    <div className="pt-20 bg-background-page dark:bg-gray-900">
      <section className="py-section bg-gradient-hero dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-h1 text-text-primary dark:text-white mb-6">
            Meet Our Team
          </h1>
          <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 max-w-4xl mx-auto">
            Dedicated healthcare professionals committed to delivering
            compassionate, world-class care across Africa.
          </p>
        </div>
      </section>

      <section ref={statsRef} className="py-section bg-background-surface dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className={`text-center group cursor-pointer transition-all duration-slow ${
                    statsVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-gradient-cta rounded-md flex items-center justify-center transform transition-all duration-normal group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-glow">
                      <Icon className="w-8 h-8 text-text-onPrimary" />
                    </div>
                  </div>
                  <div className="font-heading font-bold text-h3 text-primary-deepTeal dark:text-white mb-2 transform transition-all duration-normal group-hover:scale-110">
                    {stat.value}
                  </div>
                  <div className="font-body text-body text-text-muted dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section ref={ref} className="py-section dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-h2 text-text-primary dark:text-white mb-4">
              Leadership Team
            </h2>
            <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 max-w-3xl mx-auto">
              Visionary leaders with deep expertise in healthcare, technology,
              and community development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className={`transition-all duration-slow ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <Card variant="glass">
                  <div className={`text-center transform transition-all duration-normal ${
                    hoveredCard === index ? 'scale-105' : 'scale-100'
                  }`}>
                    {member.image ? (
                      <div
                        className={`w-24 h-24 rounded-full mx-auto mb-6 ring-4 ring-primary-mint ring-opacity-20 transform transition-all duration-normal overflow-hidden ${
                          hoveredCard === index ? 'scale-110 shadow-glow ring-8' : 'scale-100'
                        }`}
                      >
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        className={`w-24 h-24 ${member.color} rounded-full flex items-center justify-center text-text-onPrimary font-heading font-bold text-h2 mx-auto mb-6 ring-4 ring-primary-mint ring-opacity-20 transform transition-all duration-normal ${
                          hoveredCard === index ? 'scale-110 shadow-glow ring-8' : 'scale-100'
                        }`}
                      >
                        {member.avatar}
                      </div>
                    )}
                    <h3 className="font-heading font-bold text-h4 text-text-primary dark:text-white mb-1">
                      {member.name}
                    </h3>
                    <p className="font-body text-body-sm text-text-muted dark:text-gray-400 mb-2">
                      {member.country}
                    </p>
                    <p className="font-body text-body text-primary-aqua dark:text-gray-300 mb-2">
                      {member.role}
                    </p>
                    <p className="font-body text-body-sm text-text-muted dark:text-gray-400 mb-4">
                      {member.credentials}
                    </p>

                    <div className={`flex justify-center gap-3 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 transition-all duration-normal ${
                      hoveredCard === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                    }`}>
                      <button className="p-2 rounded-full bg-primary-mint dark:bg-gray-700 hover:bg-primary-aqua dark:hover:bg-gray-600 transition-all duration-fast hover:scale-110 hover:shadow-md">
                        <Mail className="w-4 h-4 text-primary-deepTeal dark:text-white" />
                      </button>
                      <button className="p-2 rounded-full bg-primary-mint dark:bg-gray-700 hover:bg-primary-aqua dark:hover:bg-gray-600 transition-all duration-fast hover:scale-110 hover:shadow-md">
                        <Linkedin className="w-4 h-4 text-primary-deepTeal dark:text-white" />
                      </button>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={joinRef} className="py-section bg-primary-deepTeal dark:bg-gray-800 overflow-hidden">
        <div className={`max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-slow ${
          joinVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <h2 className="font-heading font-bold text-h2 text-gray-900 dark:text-white mb-6">
            Join Our Team
          </h2>
          <p className="font-body text-body-lg text-gray-900 dark:text-gray-200 opacity-95 mb-8 max-w-3xl mx-auto">
            We're always looking for passionate healthcare professionals,
            technologists, and community advocates to join our mission. Be part
            of transforming African healthcare.
          </p>
          <a
            href="mailto:careers@medeasyafrica.com"
            className="inline-block font-heading font-semibold text-body-lg text-gray-900 dark:text-white bg-background-surface dark:bg-gray-700 px-8 py-4 rounded-md hover:shadow-glow transition-all duration-normal hover:-translate-y-1 hover:scale-105 active:scale-95"
          >
            careers@medeasyafrica.com
          </a>
        </div>
      </section>
    </div>
  );
}
