import { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

interface RequestServiceProps {
  onNavigate?: (page: string) => void;
}

export function RequestService({ onNavigate }: RequestServiceProps = {}) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    serviceTypes: [] as string[],
    patientName: '',
    age: '',
    gender: '',
    phone: '',
    email: '',
    address: '',
    preferredDate: '',
    preferredTime: '',
    symptoms: '',
    urgency: '',
  });

  const steps = [
    { title: 'Services', description: 'Choose your services' },
    { title: 'Patient Info', description: 'Tell us about the patient' },
    { title: 'Schedule', description: 'Pick date and time' },
    { title: 'Details', description: 'Additional information' },
    { title: 'Confirm', description: 'Review and submit' },
  ];

  const serviceTypes = [
    { value: 'home', label: 'Home Healthcare' },
    { value: 'telemedicine', label: 'Telemedicine' },
    { value: 'womens', label: "Women's Health" },
    { value: 'community', label: 'Community Wellness' },
    { value: 'pediatric', label: 'Pediatric Care' },
    { value: 'emergency', label: 'Emergency Support' },
  ];

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return formData.serviceTypes.length >= 2;
      case 1:
        return (
          formData.patientName !== '' &&
          formData.age !== '' &&
          formData.gender !== '' &&
          formData.phone !== '' &&
          formData.email !== '' &&
          formData.address !== ''
        );
      case 2:
        return (
          formData.preferredDate !== '' &&
          formData.preferredTime !== '' &&
          formData.urgency !== ''
        );
      case 3:
        return formData.symptoms !== '';
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1 && isStepValid()) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleServiceToggle = (serviceValue: string) => {
    setFormData((prev) => {
      const isSelected = prev.serviceTypes.includes(serviceValue);
      if (isSelected) {
        return {
          ...prev,
          serviceTypes: prev.serviceTypes.filter((s) => s !== serviceValue),
        };
      } else {
        return {
          ...prev,
          serviceTypes: [...prev.serviceTypes, serviceValue],
        };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
  };

  return (
    <div className="pt-20 bg-background-page dark:bg-gray-900 min-h-screen">
      <section className="py-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {isSubmitted ? (
            <div className="text-center">
              <div className="mb-8 flex justify-center">
                <div className="w-24 h-24 bg-semantic-success bg-opacity-10 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-12 h-12 text-semantic-success" />
                </div>
              </div>
              <h1 className="font-heading font-bold text-4xl sm:text-5xl text-text-primary dark:text-white mb-4">
                Thank You!
              </h1>
              <p className="font-body text-body-lg text-text-secondary dark:text-gray-300 mb-8">
                We have received your request and a member of our team will reach out to you soon.
              </p>
              <Card variant="glass" className="p-8 text-left max-w-2xl mx-auto">
                <h2 className="font-heading font-bold text-h3 text-text-primary dark:text-white mb-4">
                  What happens next?
                </h2>
                <div className="space-y-4 font-body text-body text-text-secondary dark:text-gray-300">
                  <div className="flex gap-3">
                    <div className="w-6 h-6 bg-primary-mint bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary-mint font-bold text-body-sm">1</span>
                    </div>
                    <div>
                      <p className="font-medium text-text-primary dark:text-white">Confirmation Call</p>
                      <p className="text-body-sm">A member of our team will call you at {formData.phone} to confirm your appointment details.</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-6 h-6 bg-primary-mint bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary-mint font-bold text-body-sm">2</span>
                    </div>
                    <div>
                      <p className="font-medium text-text-primary dark:text-white">Service Preparation</p>
                      <p className="text-body-sm">We'll assign a qualified healthcare professional and prepare for your scheduled service.</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-6 h-6 bg-primary-mint bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary-mint font-bold text-body-sm">3</span>
                    </div>
                    <div>
                      <p className="font-medium text-text-primary dark:text-white">Service Delivery</p>
                      <p className="text-body-sm">Our team will arrive at your scheduled time to provide the requested care.</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <p className="font-body text-body-sm text-text-muted dark:text-gray-400 mb-4">
                    A confirmation email has been sent to {formData.email}
                  </p>
                  <Button onClick={() => onNavigate?.('home')} className="w-full">
                    Return to Home
                  </Button>
                </div>
              </Card>
            </div>
          ) : (
            <>
              <div className="text-center mb-12">
                <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-h1 text-text-primary dark:text-white mb-4">
                  Request a Service
                </h1>
                <p className="font-body text-body-lg text-text-secondary dark:text-gray-300">
                  Complete the form below and our team will reach out to you within
                  24 hours.
                </p>
              </div>

          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center flex-1"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-heading font-semibold text-body transition-all duration-normal ${
                      index < currentStep
                        ? 'bg-semantic-success text-text-onPrimary'
                        : index === currentStep
                        ? 'bg-gradient-cta text-text-onPrimary scale-110'
                        : 'bg-background-muted dark:bg-gray-700 text-text-muted dark:text-gray-400'
                    }`}
                  >
                    {index < currentStep ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  <div
                    className={`text-center mt-2 transition-opacity duration-normal hidden md:block ${
                      index === currentStep
                        ? 'opacity-100'
                        : 'opacity-50'
                    }`}
                  >
                    <div className="font-heading font-semibold text-body-sm dark:text-gray-200">
                      {step.title}
                    </div>
                    <div className="font-body text-caption text-text-muted dark:text-gray-400">
                      {step.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="h-2 bg-background-muted dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-cta transition-all duration-slow ease-standard"
                style={{
                  width: `${((currentStep + 1) / steps.length) * 100}%`,
                }}
              ></div>
            </div>
          </div>

          <Card variant="glass" className="p-8">
            <form onSubmit={handleSubmit}>
              <div
                className={`transition-all duration-normal ${
                  currentStep === 0 ? 'block' : 'hidden'
                }`}
              >
                <h2 className="font-heading font-bold text-h3 text-text-primary dark:text-white mb-2">
                  Select Service Types
                </h2>
                <p className="font-body text-body text-text-secondary dark:text-gray-400 mb-6">
                  Choose at least 2 services you need from the options below
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {serviceTypes.map((service) => (
                    <label
                      key={service.value}
                      className={`flex items-center p-4 rounded-md border-2 cursor-pointer transition-all duration-fast ${
                        formData.serviceTypes.includes(service.value)
                          ? 'border-primary-mint bg-primary-mint bg-opacity-10'
                          : 'border-background-muted dark:border-gray-600 hover:border-primary-mint hover:border-opacity-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        name="serviceTypes"
                        value={service.value}
                        checked={formData.serviceTypes.includes(service.value)}
                        onChange={() => handleServiceToggle(service.value)}
                        className="w-5 h-5 rounded border-gray-300 text-primary-mint focus:ring-primary-mint focus:ring-2 mr-3"
                      />
                      <span className="font-body text-body text-text-primary dark:text-gray-200">
                        {service.label}
                      </span>
                    </label>
                  ))}
                </div>
                <p className="font-body text-body-sm text-text-muted dark:text-gray-400 mt-4">
                  Selected: {formData.serviceTypes.length} service{formData.serviceTypes.length !== 1 ? 's' : ''}
                  {formData.serviceTypes.length < 2 && ` (${2 - formData.serviceTypes.length} more required)`}
                </p>
              </div>

              <div
                className={`transition-all duration-normal ${
                  currentStep === 1 ? 'block' : 'hidden'
                }`}
              >
                <h2 className="font-heading font-bold text-h3 text-text-primary dark:text-white mb-2">
                  Patient Information
                </h2>
                <p className="font-body text-body text-text-secondary dark:text-gray-400 mb-6">
                  Please provide the patient's details. All fields are required.
                </p>
                <div className="space-y-6">
                  <div>
                    <label className="block font-body font-medium text-body text-text-primary dark:text-gray-200 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.patientName}
                      onChange={(e) =>
                        setFormData({ ...formData, patientName: e.target.value })
                      }
                      className="w-full h-12 px-4 rounded-sm border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-primary-mint focus:ring-2 focus:ring-primary-mint focus:ring-opacity-20 transition-all duration-fast outline-none font-body text-body"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-body font-medium text-body text-text-primary dark:text-gray-200 mb-2">
                        Age
                      </label>
                      <input
                        type="number"
                        value={formData.age}
                        onChange={(e) =>
                          setFormData({ ...formData, age: e.target.value })
                        }
                        className="w-full h-12 px-4 rounded-sm border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-primary-mint focus:ring-2 focus:ring-primary-mint focus:ring-opacity-20 transition-all duration-fast outline-none font-body text-body"
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-body font-medium text-body text-text-primary dark:text-gray-200 mb-2">
                        Gender
                      </label>
                      <select
                        value={formData.gender}
                        onChange={(e) =>
                          setFormData({ ...formData, gender: e.target.value })
                        }
                        className="w-full h-12 px-4 rounded-sm border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-primary-mint focus:ring-2 focus:ring-primary-mint focus:ring-opacity-20 transition-all duration-fast outline-none font-body text-body"
                        required
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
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
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-body font-medium text-body text-text-primary dark:text-gray-200 mb-2">
                      Address
                    </label>
                    <textarea
                      value={formData.address}
                      onChange={(e) =>
                        setFormData({ ...formData, address: e.target.value })
                      }
                      className="w-full h-24 px-4 py-3 rounded-sm border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-primary-mint focus:ring-2 focus:ring-primary-mint focus:ring-opacity-20 transition-all duration-fast outline-none font-body text-body resize-none"
                      required
                    />
                  </div>
                </div>
              </div>

              <div
                className={`transition-all duration-normal ${
                  currentStep === 2 ? 'block' : 'hidden'
                }`}
              >
                <h2 className="font-heading font-bold text-h3 text-text-primary dark:text-white mb-2">
                  Schedule Appointment
                </h2>
                <p className="font-body text-body text-text-secondary dark:text-gray-400 mb-6">
                  Select your preferred date, time, and urgency level
                </p>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-body font-medium text-body text-text-primary dark:text-gray-200 mb-2">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={formData.preferredDate}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            preferredDate: e.target.value,
                          })
                        }
                        className="w-full h-12 px-4 rounded-sm border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-primary-mint focus:ring-2 focus:ring-primary-mint focus:ring-opacity-20 transition-all duration-fast outline-none font-body text-body"
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-body font-medium text-body text-text-primary dark:text-gray-200 mb-2">
                        Preferred Time
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            preferredTime: e.target.value,
                          })
                        }
                        className="w-full h-12 px-4 rounded-sm border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-primary-mint focus:ring-2 focus:ring-primary-mint focus:ring-opacity-20 transition-all duration-fast outline-none font-body text-body"
                        required
                      >
                        <option value="">Select time</option>
                        <option value="morning">Morning (8AM - 12PM)</option>
                        <option value="afternoon">Afternoon (12PM - 5PM)</option>
                        <option value="evening">Evening (5PM - 8PM)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-body font-medium text-body text-text-primary dark:text-gray-200 mb-2">
                      Urgency Level
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {['routine', 'urgent', 'emergency'].map((level) => (
                        <label
                          key={level}
                          className={`flex items-center justify-center p-4 rounded-md border-2 cursor-pointer transition-all duration-fast ${
                            formData.urgency === level
                              ? 'border-primary-mint bg-primary-mint bg-opacity-10'
                              : 'border-background-muted dark:border-gray-600 hover:border-primary-mint hover:border-opacity-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="urgency"
                            value={level}
                            checked={formData.urgency === level}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                urgency: e.target.value,
                              })
                            }
                            className="sr-only"
                          />
                          <span className="font-body text-body text-text-primary dark:text-gray-200 capitalize">
                            {level}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div
                className={`transition-all duration-normal ${
                  currentStep === 3 ? 'block' : 'hidden'
                }`}
              >
                <h2 className="font-heading font-bold text-h3 text-text-primary dark:text-white mb-2">
                  Additional Details
                </h2>
                <p className="font-body text-body text-text-secondary dark:text-gray-400 mb-6">
                  Help us understand your needs better by describing your symptoms or reason for the visit
                </p>
                <div>
                  <label className="block font-body font-medium text-body text-text-primary dark:text-gray-200 mb-2">
                    Symptoms or Reason for Visit
                  </label>
                  <textarea
                    value={formData.symptoms}
                    onChange={(e) =>
                      setFormData({ ...formData, symptoms: e.target.value })
                    }
                    className="w-full h-40 px-4 py-3 rounded-sm border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-primary-mint focus:ring-2 focus:ring-primary-mint focus:ring-opacity-20 transition-all duration-fast outline-none font-body text-body resize-none"
                    placeholder="Please describe your symptoms or reason for requesting this service..."
                    required
                  />
                </div>
              </div>

              <div
                className={`transition-all duration-normal ${
                  currentStep === 4 ? 'block' : 'hidden'
                }`}
              >
                <h2 className="font-heading font-bold text-h3 text-text-primary dark:text-white mb-2">
                  Review Your Request
                </h2>
                <p className="font-body text-body text-text-secondary dark:text-gray-400 mb-6">
                  Please review your information before submitting. You can go back to make changes if needed.
                </p>
                <div className="space-y-4 font-body text-body">
                  <div className="p-4 bg-background-muted dark:bg-gray-700 bg-opacity-30 rounded-md">
                    <div className="text-text-muted dark:text-gray-400 text-body-sm mb-1">Selected Services</div>
                    <div className="text-text-primary dark:text-gray-200 font-medium">
                      {formData.serviceTypes.length > 0 ? (
                        <ul className="space-y-1">
                          {formData.serviceTypes.map((serviceValue) => (
                            <li key={serviceValue} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-semantic-success" />
                              {serviceTypes.find((s) => s.value === serviceValue)?.label}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        '-'
                      )}
                    </div>
                  </div>

                  <div className="p-4 bg-background-muted dark:bg-gray-700 bg-opacity-30 rounded-md">
                    <div className="text-text-muted dark:text-gray-400 text-body-sm mb-1">Patient Information</div>
                    <div className="text-text-primary dark:text-gray-200 font-medium">
                      {formData.patientName || '-'} ({formData.age || '-'} years, {formData.gender || '-'})
                    </div>
                    <div className="text-text-secondary dark:text-gray-300 text-body-sm mt-2">
                      {formData.phone || '-'} • {formData.email || '-'}
                    </div>
                    <div className="text-text-secondary dark:text-gray-300 text-body-sm mt-1">
                      {formData.address || '-'}
                    </div>
                  </div>

                  <div className="p-4 bg-background-muted dark:bg-gray-700 bg-opacity-30 rounded-md">
                    <div className="text-text-muted dark:text-gray-400 text-body-sm mb-1">Appointment Schedule</div>
                    <div className="text-text-primary dark:text-gray-200 font-medium">
                      {formData.preferredDate ? new Date(formData.preferredDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '-'}
                    </div>
                    <div className="text-text-secondary dark:text-gray-300 text-body-sm mt-1">
                      {formData.preferredTime === 'morning' && 'Morning (8AM - 12PM)'}
                      {formData.preferredTime === 'afternoon' && 'Afternoon (12PM - 5PM)'}
                      {formData.preferredTime === 'evening' && 'Evening (5PM - 8PM)'}
                    </div>
                  </div>

                  <div className="p-4 bg-background-muted dark:bg-gray-700 bg-opacity-30 rounded-md">
                    <div className="text-text-muted dark:text-gray-400 text-body-sm mb-1">Urgency Level</div>
                    <div className={`font-medium capitalize ${
                      formData.urgency === 'emergency' ? 'text-red-600 dark:text-red-400' :
                      formData.urgency === 'urgent' ? 'text-orange-600 dark:text-orange-400' :
                      'text-text-primary dark:text-gray-200'
                    }`}>
                      {formData.urgency || '-'}
                    </div>
                  </div>

                  <div className="p-4 bg-background-muted dark:bg-gray-700 bg-opacity-30 rounded-md">
                    <div className="text-text-muted dark:text-gray-400 text-body-sm mb-1">Symptoms / Reason for Visit</div>
                    <div className="text-text-primary dark:text-gray-200">
                      {formData.symptoms || '-'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                {!isStepValid() && currentStep < steps.length - 1 && (
                  <div className="mb-4 p-4 bg-yellow-50 dark:bg-yellow-900 dark:bg-opacity-20 border border-yellow-200 dark:border-yellow-700 rounded-md">
                    <p className="font-body text-body-sm text-yellow-800 dark:text-yellow-200">
                      {currentStep === 0
                        ? 'Please select at least 2 services before proceeding to the next step.'
                        : 'Please complete all required fields before proceeding to the next step.'}
                    </p>
                  </div>
                )}

                <div className="flex justify-between items-center">
                  <Button
                    type="button"
                    onClick={handlePrevious}
                    variant="secondary"
                    disabled={currentStep === 0}
                    className="flex items-center gap-2"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    Previous
                  </Button>

                  {currentStep < steps.length - 1 ? (
                    <Button
                      type="button"
                      onClick={handleNext}
                      disabled={!isStepValid()}
                      className="flex items-center gap-2"
                    >
                      Next
                      <ChevronRight className="w-5 h-5" />
                    </Button>
                  ) : (
                    <Button type="submit" className="flex items-center gap-2">
                      Submit Request
                      <CheckCircle className="w-5 h-5" />
                    </Button>
                  )}
                </div>
              </div>
            </form>
          </Card>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
