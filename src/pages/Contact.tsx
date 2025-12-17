import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Instagram } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+234 813 4730893'],
      color: 'text-primary-aqua',
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['getcare@medeasyafrica.com', 'contact@medeasyafrica.com'],
      color: 'text-semantic-info',
    },
    {
      icon: MapPin,
      title: 'Head Office',
      details: ['MEDEasy Africa HQ', 'PAULESI Innovation Center of Excellence', 'Ajibide Road, Ibadan', 'Oyo State, Nigeria'],
      color: 'text-semantic-success',
    },
    {
      icon: Instagram,
      title: 'Social Media',
      details: ['@MEDEasyAfrica'],
      color: 'text-semantic-warning',
    },
  ];

  return (
    <div className="pt-20 bg-background-page dark:bg-gray-900 min-h-screen">
      <section className="py-section bg-gradient-hero dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-h1 text-text-primary dark:text-white mb-6">
            Get In Touch
          </h1>
          <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 max-w-4xl mx-auto">
            Have questions? Need support? Our team is here to help you 24/7.
          </p>
        </div>
      </section>

      <section className="py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <Card key={index} variant="glass">
                  <div
                    className={`w-12 h-12 bg-gradient-cta rounded-md flex items-center justify-center mb-4`}
                  >
                    <Icon className="w-6 h-6 text-text-onPrimary" />
                  </div>
                  <h3 className="font-heading font-semibold text-h4 text-text-primary dark:text-white mb-3">
                    {info.title}
                  </h3>
                  {info.details.map((detail, idx) => (
                    <p
                      key={idx}
                      className="font-body text-body text-text-secondary dark:text-gray-300 break-words"
                    >
                      {detail}
                    </p>
                  ))}
                </Card>
              );
            })}
          </div>

          <div className="max-w-3xl mx-auto">
            <Card variant="glass" className="p-8">
              <h2 className="font-heading font-bold text-h3 text-text-primary dark:text-white mb-6 text-center">
                Send Us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-body font-medium text-body text-text-primary dark:text-gray-200 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full h-12 px-4 rounded-sm border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-primary-mint focus:ring-2 focus:ring-primary-mint focus:ring-opacity-20 transition-all duration-fast outline-none font-body text-body"
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-body font-medium text-body text-text-primary dark:text-gray-200 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full h-12 px-4 rounded-sm border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-primary-mint focus:ring-2 focus:ring-primary-mint focus:ring-opacity-20 transition-all duration-fast outline-none font-body text-body"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-body font-medium text-body text-text-primary dark:text-gray-200 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full h-12 px-4 rounded-sm border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-primary-mint focus:ring-2 focus:ring-primary-mint focus:ring-opacity-20 transition-all duration-fast outline-none font-body text-body"
                      placeholder="+254 700 000 000"
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-body font-medium text-body text-text-primary dark:text-gray-200 mb-2">
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="w-full h-12 px-4 rounded-sm border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-primary-mint focus:ring-2 focus:ring-primary-mint focus:ring-opacity-20 transition-all duration-fast outline-none font-body text-body"
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="service">Service Request</option>
                      <option value="partnership">Partnership</option>
                      <option value="career">Career Opportunity</option>
                      <option value="feedback">Feedback</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-body font-medium text-body text-text-primary dark:text-gray-200 mb-2">
                    Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full h-40 px-4 py-3 rounded-sm border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-primary-mint focus:ring-2 focus:ring-primary-mint focus:ring-opacity-20 transition-all duration-fast outline-none font-body text-body resize-none"
                    placeholder="Tell us how we can help you..."
                    required
                  />
                </div>

                <Button type="submit" className="w-full">
                  <span className="flex items-center justify-center gap-2">
                    Send Message
                    <Send className="w-5 h-5" />
                  </span>
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
