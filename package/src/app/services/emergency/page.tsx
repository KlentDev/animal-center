"use client";

import { Icon } from '@iconify/react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function EmergencyCare() {
  const [activeEmergency, setActiveEmergency] = useState(0);

  const emergencyServices = [
    {
      icon: "mdi:alert",
      title: "Trauma Care",
      description: "Immediate treatment for accidents, falls, and physical injuries",
      response: "Immediate",
      price: "₱2,000 - ₱8,000",
      features: ["Wound treatment & suturing", "Fracture stabilization", "Pain management", "X-ray diagnostics", "Emergency surgery if needed"]
    },
    {
      icon: "mdi:poison",
      title: "Toxin Ingestion",
      description: "Emergency care for poisoning, toxic substance ingestion, and allergic reactions",
      response: "Critical - Immediate",
      price: "₱3,000 - ₱10,000",
      features: ["Decontamination", "Antidote administration", "IV fluid therapy", "Activated charcoal", "24-hour monitoring"]
    },
    {
      icon: "mdi:breathing",
      title: "Respiratory Emergency",
      description: "Urgent care for breathing difficulties, choking, and respiratory distress",
      response: "Critical - Immediate",
      price: "₱2,500 - ₱7,000",
      features: ["Oxygen therapy", "Airway management", "Bronchodilators", "Chest X-rays", "Emergency intubation"]
    },
    {
      icon: "mdi:heart-alert",
      title: "Cardiac Emergency",
      description: "Life-saving care for heart conditions, collapse, and circulatory problems",
      response: "Critical - Immediate",
      price: "₱4,000 - ₱12,000",
      features: ["ECG monitoring", "Cardiac medications", "CPR if required", "Blood pressure stabilization", "ICU monitoring"]
    }
  ];

  const emergencySigns = [
    {
      icon: "mdi:breathing",
      title: "Difficulty Breathing",
      description: "Rapid breathing, choking, blue gums, or extreme panting"
    },
    {
      icon: "mdi:alert-circle",
      title: "Collapse or Unconsciousness",
      description: "Unable to stand, sudden weakness, or loss of consciousness"
    },
    {
      icon: "mdi:blood-bag",
      title: "Severe Bleeding",
      description: "Uncontrolled bleeding, blood in vomit, or bloody diarrhea"
    },
    {
      icon: "mdi:poison",
      title: "Toxin Exposure",
      description: "Known ingestion of toxic substances, plants, or human medications"
    }
  ];

  const whatToDo = [
    {
      step: "01",
      title: "Stay Calm",
      description: "Keep calm to better assess the situation and help your pet",
      icon: "mdi:meditation"
    },
    {
      step: "02",
      title: "Call Immediately",
      description: "Contact our emergency line for immediate guidance",
      icon: "mdi:phone"
    },
    {
      step: "03",
      title: "Follow Instructions",
      description: "Our team will guide you on first aid while you transport your pet",
      icon: "mdi:information"
    },
    {
      step: "04",
      title: "Safe Transport",
      description: "Carefully transport your pet using a carrier or blanket",
      icon: "mdi:car"
    },
    {
      step: "05",
      title: "Immediate Care",
      description: "Our emergency team will be ready when you arrive",
      icon: "mdi:medical-bag"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 dark:from-gray-900 dark:to-blue-900/20">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 pt-24 md:pt-32 pb-16 md:pb-24">
        
        {/* Emergency Header */}
        <div className="mb-16 text-center animate-fade-in-up">
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="relative">
              <Icon 
                icon="mdi:ambulance" 
                className="text-2xl text-red-500 animate-pulse" 
              />
            </div>
            <p className="text-sm font-medium text-red-600 dark:text-red-400 tracking-wide uppercase">
              24/7 Emergency Care
            </p>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            Emergency <span className="text-blue-500">Veterinary Care</span>
          </h1>
          
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            24/7 emergency care for animal bites, trauma, and urgent medical situations. 
            Our experienced team is always ready to provide immediate, life-saving treatment for your pet.
          </p>

          {/* Emergency Contact Banner */}
          <div className="mt-8 bg-red-500 text-white rounded-2xl p-6 max-w-2xl mx-auto shadow-lg animate-pulse">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <h3 className="text-xl font-bold mb-1">Emergency Hotline</h3>
                <p className="text-red-100">Available 24 hours, 7 days a week</p>
              </div>
              <div className="flex items-center gap-3">
                <Icon icon="mdi:phone" className="text-2xl" />
                <a 
                  href="tel:+639123456789" 
                  className="text-2xl font-bold hover:text-red-100 transition-colors"
                >
                  +63 912 345 6789
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          
          {/* Left: Emergency Services */}
          <div className="animate-slide-in-left">
            <div className="sticky top-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Emergency Services</h2>
              
              <div className="space-y-4">
                {emergencyServices.map((service, index) => (
                  <div
                    key={index}
                    className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border-2 ${
                      activeEmergency === index
                        ? 'border-red-500 bg-red-50 dark:bg-red-900/20 shadow-lg transform -translate-y-1'
                        : 'border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 hover:border-red-300'
                    }`}
                    onClick={() => setActiveEmergency(index)}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl transition-colors ${
                        activeEmergency === index 
                          ? 'bg-red-500 text-white' 
                          : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                      }`}>
                        <Icon icon={service.icon} width={24} height={24} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
                            {service.title}
                          </h3>
                          <span className="text-red-600 dark:text-red-400 font-bold text-sm">
                            {service.price}
                          </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                          {service.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs">
                          <span className={`flex items-center gap-1 ${
                            service.response.includes('Critical') 
                              ? 'text-red-600 dark:text-red-400 font-bold' 
                              : 'text-gray-500 dark:text-gray-400'
                          }`}>
                            <Icon icon="mdi:clock-alert" width={16} height={16} />
                            {service.response}
                          </span>
                        </div>
                        
                        {/* Expanded Features */}
                        {activeEmergency === index && (
                          <div className="mt-4 animate-fade-in">
                            <ul className="space-y-2 text-sm">
                              {service.features.map((feature, featureIndex) => (
                                <li key={featureIndex} className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                  <Icon icon="mdi:check" className="text-red-500 text-lg" />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Emergency CTA Button */}
              <a 
                href="tel:+639123456789" 
                className="w-full mt-8 px-8 py-4 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-3"
              >
                <Icon icon="mdi:phone" width={20} height={20} />
                Call Emergency Line Now
              </a>
            </div>
          </div>

          {/* Right: Emergency Info */}
          <div className="animate-slide-in-right">
            <div className="space-y-8">
              
              {/* Emergency Signs */}
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                  <Icon icon="mdi:alert-circle" className="text-red-500" />
                  Emergency Warning Signs
                </h3>
                <div className="grid gap-4">
                  {emergencySigns.map((sign, index) => (
                    <div 
                      key={index}
                      className="flex items-start gap-4 p-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-300"
                    >
                      <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                        <Icon icon={sign.icon} className="text-red-600 dark:text-red-400 text-xl" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                          {sign.title}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          {sign.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* What to Do in Emergency */}
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  In Case of Emergency
                </h3>
                <div className="space-y-4">
                  {whatToDo.map((step, index) => (
                    <div 
                      key={index}
                      className="flex items-start gap-4 p-3 rounded-xl hover:bg-sky-50 dark:hover:bg-sky-900/20 transition-all duration-300"
                    >
                      <div className="p-2 bg-sky-100 dark:bg-sky-900/30 rounded-lg">
                        <span className="text-sky-600 dark:text-sky-400 font-bold text-sm">
                          {step.step}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
                          <Icon icon={step.icon} className="text-sky-500" />
                          {step.title}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emergency Facilities */}
              <div className="bg-sky-500/10 rounded-2xl p-6 border border-sky-200 dark:border-sky-800">
                <h3 className="text-xl font-bold text-sky-700 dark:text-sky-300 mb-4 flex items-center gap-2">
                  <Icon icon="mdi:hospital-building" />
                  Our Emergency Facility
                </h3>
                <ul className="space-y-2 text-sm text-sky-700 dark:text-sky-300">
                  <li className="flex items-center gap-2">
                    <Icon icon="mdi:check" className="text-sky-500" />
                    Fully equipped emergency room
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon icon="mdi:check" className="text-sky-500" />
                    Advanced monitoring equipment
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon icon="mdi:check" className="text-sky-500" />
                    In-house laboratory
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon icon="mdi:check" className="text-sky-500" />
                    Digital X-ray and ultrasound
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon icon="mdi:check" className="text-sky-500" />
                    Emergency surgery suite
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Preparedness Section */}
        <div className="animate-fade-in-up">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border border-gray-200 dark:border-gray-700">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="p-4 bg-red-100 dark:bg-red-900/30 rounded-2xl w-fit mx-auto mb-4">
                  <Icon icon="mdi:clock-fast" className="text-red-600 dark:text-red-400 text-3xl" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Immediate Response</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  No appointment needed for emergencies. Walk-ins are prioritized based on severity.
                </p>
              </div>
              
              <div className="text-center">
                <div className="p-4 bg-sky-100 dark:bg-sky-900/30 rounded-2xl w-fit mx-auto mb-4">
                  <Icon icon="mdi:doctor" className="text-sky-600 dark:text-sky-400 text-3xl" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Expert Team</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Board-certified emergency veterinarians and trained technical staff available 24/7.
                </p>
              </div>
              
              <div className="text-center">
                <div className="p-4 bg-green-100 dark:bg-green-900/30 rounded-2xl w-fit mx-auto mb-4">
                  <Icon icon="mdi:medical-bag" className="text-green-600 dark:text-green-400 text-3xl" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Complete Care</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  From stabilization to recovery, we provide comprehensive emergency medical care.
                </p>
              </div>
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
        
        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }
        
        .animate-slide-in-left {
          animation: slide-in-left 0.7s ease-out;
        }
        
        .animate-slide-in-right {
          animation: slide-in-right 0.7s ease-out;
        }
        
        .animate-fade-in {
          animation: fade-in-up 0.4s ease-out;
        }
      `}</style>
    </div>
  );
}