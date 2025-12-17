import { Calendar, ExternalLink, Award, TrendingUp, Linkedin, Instagram } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useState } from 'react';

export function News() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation(0.2);
  const { ref: newsRef, isVisible: newsVisible } = useScrollAnimation(0.2);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const newsArticles = [
    {
      id: 1,
      title: 'MEDEasy Africa Wins First Position at PAULESI and AFDB Innovation Challenge',
      excerpt:
        'MEDEasy Africa has been recognized as the top innovator at the prestigious PAULESI and African Development Bank Innovation Challenge 2024, showcasing groundbreaking healthcare solutions for Africa.',
      date: '2024',
      category: 'Awards & Recognition',
      icon: Award,
      links: [
        {
          text: 'PAULESI News & Events',
          url: 'https://paulesi.org.ng/news-events/',
        },
        {
          text: 'PAU-PAULESI Event Details',
          url: 'https://pau-au.africa/institues/paulesi/institutes/paulesi/news-events/event-details/paulesi-innovation-challenge-2024',
        },
      ],
      image: '/image copy copy.png',
    },
    {
      id: 2,
      title: 'Costly Aderibigbe-Saba Leads Team to Win AU-Backed Innovation Challenge',
      excerpt:
        'Dr. Costly Aderibigbe-Saba and the MEDEasy Africa team achieved first-place victory in an African Union-backed innovation competition, representing a significant accomplishment for developing healthcare solutions across the continent.',
      date: 'February 2024',
      category: 'Awards & Recognition',
      icon: Award,
      links: [
        {
          text: 'Read Full Article - The Point',
          url: 'https://www.thepointng.com/costly-aderibigbe-saba-leads-team-to-win-au-backed-innovation-challenge/',
        },
      ],
      image: '/image copy.png',
    },
    {
      id: 3,
      title: 'MedEasy Africa Launches Home-Care Health Pilot in Ibadan, Lagos',
      excerpt:
        'MedEasy Africa has initiated a groundbreaking pilot program delivering home-based and digital healthcare services in Ibadan and Lagos. The initiative combines in-home services with digital health technology to make quality healthcare accessible to households in these metropolitan areas.',
      date: 'May 10, 2024',
      category: 'Product Launch',
      icon: TrendingUp,
      links: [
        {
          text: 'Read Full Article - The Guardian',
          url: 'https://guardian.ng/news/medeasy-africa-launches-home-care-health-pilot-in-ibadan-lagos/',
        },
      ],
      image: '/medeasy_logo_png_black.png',
    },
  ];

  return (
    <div className="pt-20 bg-background-page dark:bg-gray-900 min-h-screen">
      <section className="py-section bg-gradient-hero dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            ref={headerRef}
            className={`transition-all duration-slow ${
              headerVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-cta rounded-full mb-6 transform transition-all duration-normal hover:scale-110 hover:rotate-12">
              <TrendingUp className="w-8 h-8 text-text-onPrimary" />
            </div>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-h1 text-text-primary dark:text-white mb-6">
              News & Updates
            </h1>
            <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 max-w-4xl mx-auto">
              Stay informed about MEDEasy Africa's latest achievements, partnerships, and innovations in healthcare delivery.
            </p>
          </div>
        </div>
      </section>

      <section ref={newsRef} className="py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8">
            {newsArticles.map((article, index) => {
              const Icon = article.icon;
              return (
                <div
                  key={article.id}
                  className={`transition-all duration-slow ${
                    newsVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-12'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <Card variant="glass" className="overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <div className="relative h-64 lg:h-auto overflow-hidden rounded-md">
                        <img
                          src={article.image}
                          alt={article.title}
                          className={`w-full h-full object-cover transition-all duration-slow ${
                            hoveredCard === index ? 'scale-110' : 'scale-100'
                          }`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary-deepGreen/30 to-transparent"></div>
                      </div>

                      <div className="flex flex-col justify-center py-4">
                        <div className="flex items-center gap-4 mb-4">
                          <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-cta rounded-md transform transition-all duration-normal ${
                            hoveredCard === index ? 'scale-110 rotate-6' : 'scale-100 rotate-0'
                          }`}>
                            <Icon className="w-6 h-6 text-text-onPrimary" />
                          </div>
                          <span className="inline-block px-4 py-1 bg-primary-mint/20 text-primary-deepTeal dark:bg-primary-mint/10 dark:text-primary-mint rounded-full font-body text-body-sm font-semibold">
                            {article.category}
                          </span>
                        </div>

                        <h2 className="font-heading font-bold text-h3 text-text-primary dark:text-white mb-4">
                          {article.title}
                        </h2>

                        <p className="font-body text-body text-text-secondary dark:text-gray-300 mb-6 leading-relaxed">
                          {article.excerpt}
                        </p>

                        <div className="flex items-center gap-2 text-text-secondary dark:text-gray-400 mb-6">
                          <Calendar className="w-4 h-4" />
                          <span className="font-body text-body-sm">{article.date}</span>
                        </div>

                        <div className="space-y-3">
                          <h3 className="font-heading font-semibold text-body text-text-primary dark:text-white">
                            Read More:
                          </h3>
                          {article.links.map((link, linkIndex) => (
                            <a
                              key={linkIndex}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 text-primary-deepTeal dark:text-primary-aqua hover:text-primary-mint dark:hover:text-primary-mint transition-colors duration-fast group"
                            >
                              <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-normal" />
                              <span className="font-body text-body underline">
                                {link.text}
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-section bg-background-surface dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-h2 text-text-primary dark:text-white mb-4">
            Stay Connected
          </h2>
          <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 mb-8">
            Follow us on social media for the latest updates and health insights
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://www.linkedin.com/company/medeasy-africa/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A66C2] text-white rounded-md font-body font-semibold hover:scale-105 hover:-translate-y-1 transition-all duration-normal"
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/medeasyafrica_/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#FD1D1D] text-white rounded-md font-body font-semibold hover:scale-105 hover:-translate-y-1 transition-all duration-normal"
            >
              <Instagram className="w-5 h-5" />
              Instagram
            </a>
            <a
              href="https://x.com/MedeasyAfrica"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-md font-body font-semibold hover:scale-105 hover:-translate-y-1 transition-all duration-normal"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              X
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
