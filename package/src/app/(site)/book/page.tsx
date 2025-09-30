"use client";

import { Icon } from '@iconify/react'
import { useState } from 'react'

export default function BookAppointment() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedService, setSelectedService] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')

const services = [
  {
    id: 'grooming',
    icon: 'mdi:spa',
    title: 'Pet Grooming',
    description: 'Full grooming service with bath, haircut, and styling',
    duration: '2-3 hours'
  },
  {
    id: 'vet-checkup',
    icon: 'mdi:stethoscope',
    title: 'Veterinary Checkup',
    description: 'Comprehensive health examination and consultation',
    duration: '30-45 mins'
  },
  {
    id: 'anti-rabies',
    icon: 'mdi:syringe',
    title: 'Anti-Rabies Vaccination',
    description: 'Protect your pet from rabies with essential vaccination',
    duration: '20-30 mins'
  },
  {
    id: 'other-services',
    icon: 'mdi:clipboard-check',
    title: 'Other Services',
    description: 'Additional services such as deworming, flea treatment, and health check-ups',
    duration: '30-60 mins'
  }
]

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', 
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
  ]

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4))
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log({
      service: selectedService,
      date: selectedDate,
      time: selectedTime
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 dark:from-gray-900 dark:to-blue-900/20">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 pt-24 md:pt-32 pb-16 md:pb-24">
        
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="relative">
              <Icon 
                icon="mdi:calendar-edit" 
                className="text-2xl text-sky-500 animate-pulse" 
              />
            </div>
            <p className="text-sm font-medium text-sky-600 dark:text-sky-400 tracking-wide uppercase">
              Book Appointment
            </p>
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
            Schedule Your <span className="text-sky-500">Visit</span>
          </h1>
          
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Book your pet&apos;s appointment with our expert team. We&apos;ll make sure they receive the best care possible.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12 animate-fade-in-up">
          <div className="flex justify-between items-center max-w-2xl mx-auto">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                  step === currentStep
                    ? 'bg-sky-500 border-sky-500 text-white shadow-lg transform scale-110'
                    : step < currentStep
                    ? 'bg-sky-100 border-sky-500 text-sky-500 dark:bg-sky-900/30'
                    : 'border-gray-300 dark:border-gray-600 text-gray-400 dark:text-gray-500'
                }`}>
                  {step < currentStep ? (
                    <Icon icon="mdi:check" className="text-lg" />
                  ) : (
                    <span className="font-semibold">{step}</span>
                  )}
                </div>
                {step < 4 && (
                  <div className={`w-16 h-1 transition-all duration-300 ${
                    step < currentStep ? 'bg-sky-500' : 'bg-gray-300 dark:bg-gray-600'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between max-w-2xl mx-auto mt-3 text-sm">
            <span className={`transition-colors ${currentStep >= 1 ? 'text-sky-600 dark:text-sky-400 font-medium' : 'text-gray-400'}`}>Service</span>
            <span className={`transition-colors ${currentStep >= 2 ? 'text-sky-600 dark:text-sky-400 font-medium' : 'text-gray-400'}`}>Date & Time</span>
            <span className={`transition-colors ${currentStep >= 3 ? 'text-sky-600 dark:text-sky-400 font-medium' : 'text-gray-400'}`}>Details</span>
            <span className={`transition-colors ${currentStep >= 4 ? 'text-sky-600 dark:text-sky-400 font-medium' : 'text-gray-400'}`}>Confirm</span>
          </div>
        </div>

        {/* Booking Form */}
        <div className="animate-slide-in-up">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-xl dark:shadow-gray-900/30 border border-gray-200/50 dark:border-gray-700/50 p-6 md:p-8">
            
            {/* Step 1: Service Selection */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Select Service</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      onClick={() => {
                        setSelectedService(service.id)
                        setTimeout(nextStep, 400)
                      }}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                        selectedService === service.id
                          ? 'border-sky-500 bg-sky-50 dark:bg-sky-900/20 shadow-lg transform scale-105'
                          : 'border-gray-200 dark:border-gray-700 hover:border-sky-300 dark:hover:border-sky-600 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl transition-colors ${
                          selectedService === service.id
                            ? 'bg-sky-500 text-white'
                            : 'bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400'
                        }`}>
                          <Icon icon={service.icon} width={24} height={24} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                            {service.title}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                            {service.description}
                          </p>
                          <span className="text-xs text-sky-600 dark:text-sky-400 font-medium">
                            {service.duration}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Date & Time Selection */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Select Date & Time</h3>
                
                {/* Date Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Choose Date
                  </label>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 transition-all duration-200"
                  />
                </div>

                {/* Time Slots */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Available Time Slots
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => {
                          setSelectedTime(time)
                          setTimeout(nextStep, 400)
                        }}
                        className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                          selectedTime === time
                            ? 'border-sky-500 bg-sky-500 text-white shadow-lg transform scale-105'
                            : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-sky-300 dark:hover:border-sky-600'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Pet & Owner Details */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Pet & Owner Details</h3>
                
                <form className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Pet Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 transition-all duration-200"
                        placeholder="Your pet's name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Pet Type/Breed *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 transition-all duration-200"
                        placeholder="e.g., Golden Retriever"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 transition-all duration-200"
                      placeholder="Your full name"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 transition-all duration-200"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 transition-all duration-200"
                        placeholder="+63 912 345 6789"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Additional Notes
                    </label>
                    <textarea
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white dark:bg-gray-700 transition-all duration-200 resize-none"
                      placeholder="Any special requirements or notes for our team..."
                    />
                  </div>
                </form>
              </div>
            )}

            {/* Step 4: Confirmation */}
            {currentStep === 4 && (
              <div className="text-center space-y-6">
                <div className="w-20 h-20 bg-sky-100 dark:bg-sky-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon icon="mdi:check" className="text-sky-500 text-3xl" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Appointment Confirmed!
                </h3>
                
                <div className="bg-sky-50 dark:bg-sky-900/20 rounded-2xl p-6 max-w-md mx-auto">
                  <div className="space-y-3 text-left">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Service:</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {services.find(s => s.id === selectedService)?.title}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Date:</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {new Date(selectedDate).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Time:</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{selectedTime}</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-300">
                  We&apos;ve sent a confirmation email with all the details. 
                  Please arrive 10 minutes before your scheduled time.
                </p>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className={`flex ${currentStep === 1 ? 'justify-end' : 'justify-between'} mt-8 pt-6 border-t border-gray-200 dark:border-gray-700`}>
              {currentStep > 1 && currentStep < 4 && (
                <button
                  onClick={prevStep}
                  className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 flex items-center gap-2"
                >
                  <Icon icon="mdi:chevron-left" width={20} height={20} />
                  Back
                </button>
              )}
              
              {currentStep < 3 ? (
                <button
                  onClick={nextStep}
                  disabled={currentStep === 1 && !selectedService || currentStep === 2 && (!selectedDate || !selectedTime)}
                  className="px-8 py-3 bg-sky-500 hover:bg-sky-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2 ml-auto"
                >
                  Continue
                  <Icon icon="mdi:chevron-right" width={20} height={20} />
                </button>
              ) : currentStep === 3 ? (
                <button
                  onClick={nextStep}
                  className="px-8 py-3 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2 ml-auto"
                >
                  Confirm Appointment
                  <Icon icon="mdi:check" width={20} height={20} />
                </button>
              ) : (
                <button
                  onClick={() => {
                    setCurrentStep(1)
                    setSelectedService('')
                    setSelectedDate('')
                    setSelectedTime('')
                  }}
                  className="px-8 py-3 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2 mx-auto"
                >
                  Book Another Appointment
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-in-up {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }
        
        .animate-slide-in-up {
          animation: slide-in-up 0.7s ease-out;
        }
      `}</style>
    </div>
  )
}