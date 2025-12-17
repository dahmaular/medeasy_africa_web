import { useState, FormEvent } from 'react';
import { UserPlus, Stethoscope, CheckCircle2, AlertCircle } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { supabase } from '../lib/supabase';

export function ProviderSignup() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation(0.2);
  const { ref: formRef, isVisible: formVisible } = useScrollAnimation(0.2);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    profession_type: '',
    registration_number: '',
    regulatory_body: '',
    years_of_experience: '',
    specialization: '',
    current_location: '',
    availability: '',
    additional_info: '',
  });

  const professionTypes = [
    'Medical Doctor',
    'Nurse',
    'Midwife',
    'Pharmacist',
    'Laboratory Scientist',
    'Physiotherapist',
    'Other Healthcare Professional',
  ];

  const regulatoryBodies = [
    'MDCN (Medical & Dental Council of Nigeria)',
    'NMCN (Nursing & Midwifery Council of Nigeria)',
    'PCN (Pharmacists Council of Nigeria)',
    'MLSCN (Medical Laboratory Science Council)',
    'Other',
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const { error } = await supabase
        .from('healthcare_provider_signups')
        .insert([
          {
            ...formData,
            years_of_experience: parseInt(formData.years_of_experience) || 0,
          },
        ]);

      if (error) throw error;

      setSubmitStatus('success');
      setFormData({
        full_name: '',
        email: '',
        phone: '',
        profession_type: '',
        registration_number: '',
        regulatory_body: '',
        years_of_experience: '',
        specialization: '',
        current_location: '',
        availability: '',
        additional_info: '',
      });

      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } catch (error: any) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
      setErrorMessage(error.message || 'Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-20 bg-background-page dark:bg-gray-900">
      <section className="py-section bg-gradient-hero dark:bg-gray-800">
        <div
          ref={headerRef}
          className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-slow ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-cta rounded-full mb-6">
            <Stethoscope className="w-10 h-10 text-text-onPrimary" />
          </div>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-h1 text-text-primary dark:text-white mb-6">
            Join Our Healthcare Provider Network
          </h1>
          <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Be part of Africa's most trusted healthcare platform. Help us deliver compassionate,
            quality care to families across the continent.
          </p>
        </div>
      </section>

      <section className="py-section bg-background-surface dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitStatus === 'success' && (
            <div className="mb-8 p-6 bg-semantic-success bg-opacity-10 border-l-4 border-semantic-success rounded-r-lg">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-semantic-success flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-heading font-semibold text-body-lg text-text-primary dark:text-white mb-2">
                    Application Submitted Successfully!
                  </h3>
                  <p className="font-body text-body text-text-secondary dark:text-gray-300">
                    Thank you for your interest in joining MEDEasy Africa. We will review your
                    application and get back to you within 3-5 business days.
                  </p>
                </div>
              </div>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="mb-8 p-6 bg-semantic-error bg-opacity-10 border-l-4 border-semantic-error rounded-r-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-semantic-error flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-heading font-semibold text-body-lg text-text-primary dark:text-white mb-2">
                    Submission Failed
                  </h3>
                  <p className="font-body text-body text-text-secondary dark:text-gray-300">
                    {errorMessage}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div
            ref={formRef}
            className={`transition-all duration-slow ${
              formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <Card variant="elevated">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-background-muted dark:border-gray-700 pb-6">
                  <h2 className="font-heading font-semibold text-h3 text-text-primary dark:text-white mb-2 flex items-center gap-2">
                    <UserPlus className="w-6 h-6 text-primary-deepTeal dark:text-primary-mint" />
                    Personal Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="full_name"
                      className="block font-body text-body-sm font-medium text-text-primary dark:text-white mb-2"
                    >
                      Full Name <span className="text-semantic-error">*</span>
                    </label>
                    <input
                      type="text"
                      id="full_name"
                      name="full_name"
                      required
                      value={formData.full_name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-md border border-background-muted dark:border-gray-600 bg-background-page dark:bg-gray-900 text-text-primary dark:text-white font-body focus:outline-none focus:ring-2 focus:ring-primary-mint transition-all duration-fast"
                      placeholder="Dr. John Doe"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block font-body text-body-sm font-medium text-text-primary dark:text-white mb-2"
                    >
                      Email Address <span className="text-semantic-error">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-md border border-background-muted dark:border-gray-600 bg-background-page dark:bg-gray-900 text-text-primary dark:text-white font-body focus:outline-none focus:ring-2 focus:ring-primary-mint transition-all duration-fast"
                      placeholder="john.doe@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-body text-body-sm font-medium text-text-primary dark:text-white mb-2"
                    >
                      Phone Number <span className="text-semantic-error">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-md border border-background-muted dark:border-gray-600 bg-background-page dark:bg-gray-900 text-text-primary dark:text-white font-body focus:outline-none focus:ring-2 focus:ring-primary-mint transition-all duration-fast"
                      placeholder="+234 XXX XXX XXXX"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="current_location"
                      className="block font-body text-body-sm font-medium text-text-primary dark:text-white mb-2"
                    >
                      Current Location <span className="text-semantic-error">*</span>
                    </label>
                    <input
                      type="text"
                      id="current_location"
                      name="current_location"
                      required
                      value={formData.current_location}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-md border border-background-muted dark:border-gray-600 bg-background-page dark:bg-gray-900 text-text-primary dark:text-white font-body focus:outline-none focus:ring-2 focus:ring-primary-mint transition-all duration-fast"
                      placeholder="Lagos, Nigeria"
                    />
                  </div>
                </div>

                <div className="border-b border-background-muted dark:border-gray-700 pb-6 pt-6">
                  <h2 className="font-heading font-semibold text-h3 text-text-primary dark:text-white mb-2 flex items-center gap-2">
                    <Stethoscope className="w-6 h-6 text-primary-deepTeal dark:text-primary-mint" />
                    Professional Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="profession_type"
                      className="block font-body text-body-sm font-medium text-text-primary dark:text-white mb-2"
                    >
                      Profession Type <span className="text-semantic-error">*</span>
                    </label>
                    <select
                      id="profession_type"
                      name="profession_type"
                      required
                      value={formData.profession_type}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-md border border-background-muted dark:border-gray-600 bg-background-page dark:bg-gray-900 text-text-primary dark:text-white font-body focus:outline-none focus:ring-2 focus:ring-primary-mint transition-all duration-fast"
                    >
                      <option value="">Select profession</option>
                      {professionTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="regulatory_body"
                      className="block font-body text-body-sm font-medium text-text-primary dark:text-white mb-2"
                    >
                      Regulatory Body <span className="text-semantic-error">*</span>
                    </label>
                    <select
                      id="regulatory_body"
                      name="regulatory_body"
                      required
                      value={formData.regulatory_body}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-md border border-background-muted dark:border-gray-600 bg-background-page dark:bg-gray-900 text-text-primary dark:text-white font-body focus:outline-none focus:ring-2 focus:ring-primary-mint transition-all duration-fast"
                    >
                      <option value="">Select regulatory body</option>
                      {regulatoryBodies.map((body) => (
                        <option key={body} value={body}>
                          {body}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="registration_number"
                      className="block font-body text-body-sm font-medium text-text-primary dark:text-white mb-2"
                    >
                      Professional Registration Number <span className="text-semantic-error">*</span>
                    </label>
                    <input
                      type="text"
                      id="registration_number"
                      name="registration_number"
                      required
                      value={formData.registration_number}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-md border border-background-muted dark:border-gray-600 bg-background-page dark:bg-gray-900 text-text-primary dark:text-white font-body focus:outline-none focus:ring-2 focus:ring-primary-mint transition-all duration-fast"
                      placeholder="e.g., MDCN/12345"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="years_of_experience"
                      className="block font-body text-body-sm font-medium text-text-primary dark:text-white mb-2"
                    >
                      Years of Experience <span className="text-semantic-error">*</span>
                    </label>
                    <input
                      type="number"
                      id="years_of_experience"
                      name="years_of_experience"
                      required
                      min="0"
                      value={formData.years_of_experience}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-md border border-background-muted dark:border-gray-600 bg-background-page dark:bg-gray-900 text-text-primary dark:text-white font-body focus:outline-none focus:ring-2 focus:ring-primary-mint transition-all duration-fast"
                      placeholder="5"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="specialization"
                      className="block font-body text-body-sm font-medium text-text-primary dark:text-white mb-2"
                    >
                      Specialization / Area of Expertise
                    </label>
                    <input
                      type="text"
                      id="specialization"
                      name="specialization"
                      value={formData.specialization}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-md border border-background-muted dark:border-gray-600 bg-background-page dark:bg-gray-900 text-text-primary dark:text-white font-body focus:outline-none focus:ring-2 focus:ring-primary-mint transition-all duration-fast"
                      placeholder="e.g., Cardiology, Pediatrics, General Practice"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="availability"
                      className="block font-body text-body-sm font-medium text-text-primary dark:text-white mb-2"
                    >
                      Availability
                    </label>
                    <input
                      type="text"
                      id="availability"
                      name="availability"
                      value={formData.availability}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-md border border-background-muted dark:border-gray-600 bg-background-page dark:bg-gray-900 text-text-primary dark:text-white font-body focus:outline-none focus:ring-2 focus:ring-primary-mint transition-all duration-fast"
                      placeholder="e.g., Weekdays 9am-5pm, Weekends, On-call"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="additional_info"
                      className="block font-body text-body-sm font-medium text-text-primary dark:text-white mb-2"
                    >
                      Additional Information
                    </label>
                    <textarea
                      id="additional_info"
                      name="additional_info"
                      rows={4}
                      value={formData.additional_info}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-md border border-background-muted dark:border-gray-600 bg-background-page dark:bg-gray-900 text-text-primary dark:text-white font-body focus:outline-none focus:ring-2 focus:ring-primary-mint transition-all duration-fast resize-none"
                      placeholder="Tell us more about yourself, your experience, and why you want to join MEDEasy Africa..."
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-background-muted dark:border-gray-700">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-4 text-body-lg disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95 transition-all duration-normal"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Application'}
                  </Button>
                  <p className="font-body text-body-sm text-text-secondary dark:text-gray-400 mt-4">
                    <span className="text-semantic-error">*</span> Required fields
                  </p>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
