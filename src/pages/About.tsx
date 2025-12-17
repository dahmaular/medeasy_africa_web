import { Target, Users, Award, Heart, Shield, Zap, Eye, Users2, CheckCircle2 } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useState } from 'react';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export function About({ onNavigate }: AboutProps) {
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollAnimation(0.2);
  const { ref: storyRef, isVisible: storyVisible } = useScrollAnimation(0.2);
  const { ref: problemRef, isVisible: problemVisible } = useScrollAnimation(0.2);
  const { ref: regulatoryRef, isVisible: regulatoryVisible } = useScrollAnimation(0.2);
  const { ref: missionRef, isVisible: missionVisible } = useScrollAnimation(0.2);
  const { ref: visionRef, isVisible: visionVisible } = useScrollAnimation(0.2);
  const { ref: joinRef, isVisible: joinVisible } = useScrollAnimation(0.2);
  const [hoveredValue, setHoveredValue] = useState<number | null>(null);

  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description:
        'Every patient interaction is rooted in empathy, respect, and genuine care for wellbeing.',
    },
    {
      icon: Shield,
      title: 'Safety',
      description:
        'We prioritize the safety and security of every patient, ensuring the highest standards of care.',
    },
    {
      icon: Users2,
      title: 'Dignity',
      description:
        'We honor the dignity of every individual, treating all patients with respect and compassion.',
    },
    {
      icon: Award,
      title: 'Clinical Excellence',
      description:
        'We maintain the highest standards of medical practice and continuous professional development.',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description:
        'Leveraging technology and creative solutions to overcome healthcare barriers.',
    },
    {
      icon: Target,
      title: 'Equity',
      description:
        'Ensuring fair and just access to quality healthcare for all communities.',
    },
  ];

  return (
    <div className="pt-20 bg-background-page dark:bg-gray-900">
      <section className="py-section bg-gradient-hero dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-h1 text-text-primary dark:text-white mb-6">
            About MedEasy Africa
          </h1>
          <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            We are reimagining healthcare delivery across Africa, making quality
            medical services accessible, affordable, and dignified for every
            family.
          </p>
        </div>
      </section>

      <section ref={regulatoryRef} className="py-12 bg-background-surface dark:bg-gray-800 border-b border-background-muted dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center transition-all duration-slow ${
              regulatoryVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="flex items-center justify-center gap-2 mb-6">
              <CheckCircle2 className="w-6 h-6 text-semantic-success" />
              <h3 className="font-heading font-semibold text-h4 text-text-primary dark:text-white">
                Approved & Supported By
              </h3>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
              <div className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-background-muted dark:hover:bg-gray-700 transition-all duration-fast">
                <div className="w-20 h-20 rounded-full flex items-center justify-center overflow-hidden">
                  <img src="/nigerian_medical_association_logo.jpg" alt="NMA" className="w-full h-full object-contain" />
                </div>
                <span className="font-body text-body-sm text-text-secondary dark:text-gray-400 text-center">Nigerian Medical<br />Association</span>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-background-muted dark:hover:bg-gray-700 transition-all duration-fast">
                <div className="w-20 h-20 rounded-full flex items-center justify-center overflow-hidden">
                  <img src="/mdcn_logo.jpeg" alt="MDCN" className="w-full h-full object-contain" />
                </div>
                <span className="font-body text-body-sm text-text-secondary dark:text-gray-400 text-center">Medical & Dental<br />Council of Nigeria</span>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-background-muted dark:hover:bg-gray-700 transition-all duration-fast">
                <div className="w-20 h-20 rounded-full flex items-center justify-center overflow-hidden">
                  <img src="/image copy copy copy.png" alt="NMCN" className="w-full h-full object-contain" />
                </div>
                <span className="font-body text-body-sm text-text-secondary dark:text-gray-400 text-center">Nursing & Midwifery<br />Council of Nigeria</span>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-background-muted dark:hover:bg-gray-700 transition-all duration-fast">
                <div className="w-20 h-20 rounded-full flex items-center justify-center overflow-hidden">
                  <img src="/logo_of_nigerian_association_of_resident_doctor(nard).jpg" alt="NARD" className="w-full h-full object-contain" />
                </div>
                <span className="font-body text-body-sm text-text-secondary dark:text-gray-400 text-center">Nigerian Association<br />of Resident Doctors</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={storyRef} className="py-section bg-background-surface dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-slow ${
              storyVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            <div>
              <h2 className="font-heading font-bold text-h2 text-text-primary dark:text-white mb-6">
                Our Story
              </h2>
              <div className="space-y-4 font-body text-body text-text-secondary dark:text-gray-300 leading-relaxed">
                <p>
                  MEDEasy Africa was born from personal loss, the kind that forces you to confront the gaps in our healthcare system and the reality that many lives are affected because care arrives too late. That moment of pain became the beginning of a purpose.
                </p>
                <p>
                  On the campus of the Pan-African University, Ibadan, six exceptional individuals met by chance. Each came with a different background and a shared belief that Africa deserves healthcare that is accessible, compassionate, and dignified. A simple conversation became a clear mission, and that mission grew into MEDEasy Africa.
                </p>
                <p>
                  MEDEasy Africa is a digital health platform designed to remove the barriers that prevent people from getting quality care. We bring healthcare closer through home-based care, virtual consultations, women's health services, chronic care support, and community programs. Our goal is to connect patients with skilled and empathetic clinicians and to make care easy to reach for every African.
                </p>
                <p>
                  Our purpose is clear. No one should be left behind because healthcare was too far, too costly, or too late. What began with six people has grown into a movement for accessible healthcare across the continent.
                </p>
                <p>
                  MEDEasy Africa is a promise that every African deserves care they can trust wherever they are.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-lg overflow-hidden shadow-glow transform transition-all duration-slow hover:scale-105">
                <img
                  src="/image copy.png"
                  alt="MEDEasy Africa team"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-deepGreen/20 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={problemRef} className="py-section bg-background-page dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`transition-all duration-slow ${
              problemVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="text-center mb-12">
              <h2 className="font-heading font-bold text-h2 text-text-primary dark:text-white mb-6">
                The Problem We Are Solving
              </h2>
            </div>

            <div className="max-w-5xl mx-auto space-y-6 font-body text-body text-text-secondary dark:text-gray-300 leading-relaxed">
              <p>
                Africa is facing a silent health emergency. Noncommunicable diseases now account for up to 88% of deaths in some regions, with millions battling diabetes, hypertension, stroke, and heart disease: often alone, at home, and without timely help. In Nigeria alone, 11.2 million people live with diabetes, while over 80 million face hypertension, with many experiencing dangerous hypoglycemic episodes when no care is available.
              </p>

              <p>
                This crisis is worsening as doctors and nurses leave the continent in record numbers, leaving fragile systems overstretched and patients waiting too long for care that could save their lives.
              </p>

              <p>
                Women suffer the most in this system. Many lack access to confidential, respectful, and timely women's health services, especially for reproductive, hormonal, maternal, and chronic conditions. Stigma, distance, and fear of judgment keep countless women from seeking help until it is too late.
              </p>

              <div className="bg-semantic-error bg-opacity-5 dark:bg-opacity-10 border-l-4 border-semantic-error p-6 rounded-r-lg my-8">
                <p className="font-semibold text-text-primary dark:text-white mb-4">
                  The result is a deadly cycle:
                </p>
                <p className="text-text-secondary dark:text-gray-300">
                  More chronic illness → fewer health workers → longer delays → more emergencies at home → more preventable deaths.
                </p>
              </div>

              <p className="font-semibold text-body-lg text-text-primary dark:text-white">
                MEDEasy Africa was created to close this gap, ensuring that no one, especially women, the elderly, and those living with chronic diseases, is ever left to fight alone.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section ref={missionRef} className="py-section bg-primary-deepTeal dark:bg-gray-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center transition-all duration-slow ${
              missionVisible
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-0 translate-y-12 scale-95'
            }`}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-background-surface dark:bg-gray-800 rounded-full mb-6 transform transition-all duration-normal hover:scale-110 hover:rotate-12">
              <Target className="w-10 h-10 text-primary-deepTeal dark:text-white" />
            </div>
            <h2 className="font-heading font-bold text-h2 text-black mb-6">
              Our Mission
            </h2>
            <p className="font-body text-body-lg text-black leading-relaxed">
              To build Africa's most trusted, patient-centered healthcare platform—bringing{' '}
              <span className="font-semibold">home-based care</span>,{' '}
              <span className="font-semibold">telemedicine</span>,{' '}
              <span className="font-semibold">women's health services</span>, and{' '}
              <span className="font-semibold">compassionate clinical support</span> closer to families everywhere.
            </p>
          </div>
        </div>
      </section>

      <section ref={visionRef} className="py-section bg-background-surface dark:bg-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center transition-all duration-slow ${
              visionVisible
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-0 translate-y-12 scale-95'
            }`}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-cta rounded-full mb-6 transform transition-all duration-normal hover:scale-110 hover:rotate-12">
              <Eye className="w-10 h-10 text-text-onPrimary" />
            </div>
            <h2 className="font-heading font-bold text-h2 text-text-primary dark:text-white mb-6">
              Our Vision
            </h2>
            <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 leading-relaxed">
              A continent where no one dies from preventable conditions due to delayed care, distance barriers, or lack of support.
            </p>
          </div>
        </div>
      </section>

      <section ref={valuesRef} className="py-section bg-background-page dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-h2 text-text-primary dark:text-white mb-4">
              Our Values
            </h2>
            <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 max-w-3xl mx-auto">
              These principles guide every decision we make and every service we
              provide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className={`transition-all duration-slow ${
                    valuesVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                  onMouseEnter={() => setHoveredValue(index)}
                  onMouseLeave={() => setHoveredValue(null)}
                >
                  <Card variant="glass">
                    <div className={`transform transition-all duration-normal ${
                      hoveredValue === index ? 'scale-105' : 'scale-100'
                    }`}>
                      <div className={`w-14 h-14 bg-gradient-cta rounded-md flex items-center justify-center mb-4 transform transition-all duration-normal ${
                        hoveredValue === index ? 'scale-110 rotate-6 shadow-glow' : 'scale-100 rotate-0'
                      }`}>
                        <Icon className="w-7 h-7 text-text-onPrimary" />
                      </div>
                      <h3 className="font-heading font-semibold text-h4 text-text-primary dark:text-white mb-3">
                        {value.title}
                      </h3>
                      <p className="font-body text-body text-text-secondary dark:text-gray-300">
                        {value.description}
                      </p>
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section ref={joinRef} className="py-section bg-gradient-cta dark:bg-gray-800 overflow-hidden">
        <div className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-slow ${
          joinVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <h2 className="font-heading font-bold text-h2 text-text-onPrimary dark:text-white mb-6">
            Join Our Mission
          </h2>
          <p className="font-body text-body-lg text-text-onPrimary dark:text-gray-200 opacity-95 mb-8">
            Whether you're a healthcare professional, partner organization, or
            someone passionate about improving African healthcare, there's a
            place for you in our movement.
          </p>
          <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-normal ${
            joinVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ transitionDelay: '200ms' }}>
            <Button
              onClick={() => onNavigate('team')}
              className="bg-background-surface dark:bg-gray-700 text-primary-deepTeal dark:text-white hover:scale-105 hover:-translate-y-1 active:scale-95 transition-all duration-normal"
            >
              Meet Our Team
            </Button>
            <Button
              variant="secondary"
              onClick={() => onNavigate('contact')}
              className="border-background-surface dark:border-gray-600 text-background-surface dark:text-gray-200 hover:scale-105 hover:-translate-y-1 active:scale-95 transition-all duration-normal"
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
