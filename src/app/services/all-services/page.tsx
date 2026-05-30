"use client";

import { Icon } from '@iconify/react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function AllServices() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      title: "Pet Grooming",
      description: "Professional grooming services to keep your pets looking and feeling their best",
      shortDescription: "Stress-free baths, trims, and coat care",
      icon: "mdi:spa",
      image: "/images/services/grooming.png",
      link: "/services/pet-grooming",
      color: "from-amber-500 to-orange-500",
      bgColor: "bg-amber-50 dark:bg-amber-900/20",
      features: ["Bath & Blow-dry", "Haircut & Styling", "Nail Trimming", "Ear Cleaning"],
      popular: true
    },
    {
      id: 2,
      title: "Veterinary Care",
      description: "Comprehensive medical care from licensed veterinarians for your pet's health",
      shortDescription: "Checkups, diagnostics, and health monitoring",
      icon: "mdi:medical-bag",
      image: "/images/services/veterinary.png",
      link: "/services/veterinary",
      color: "from-sky-500 to-blue-500",
      bgColor: "bg-sky-50 dark:bg-sky-900/20",
      features: ["Health Checkups", "Vaccinations", "Diagnostics", "Dental Care"],
      popular: true
    },
    {
      id: 3,
      title: "Adoption Center",
      description: "Find your perfect furry companion and give them a forever home",
      shortDescription: "Change a life—adopt a pet in need",
      icon: "mdi:home-heart",
      image: "/images/services/adoption.png",
      link: "/services/adoption",
      color: "from-emerald-500 to-green-500",
      bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
      features: ["Pet Matching", "Home Checks", "Adoption Support", "Follow-up Care"],
      popular: false
    },
    {
      id: 4,
      title: "Emergency Care",
      description: "24/7 emergency services for urgent medical situations and trauma care",
      shortDescription: "Immediate care for critical situations",
      icon: "mdi:ambulance",
      image: "/images/services/emergency.png",
      link: "/services/emergency",
      color: "from-red-500 to-rose-500",
      bgColor: "bg-red-50 dark:bg-red-900/20",
      features: ["Trauma Care", "Toxin Response", "Critical Care", "24/7 Availability"],
      popular: true
    }
  ];

const additionalServices = [
  {
    icon: "mdi:needle",
    title: "Anti-Rabies Clinic",
    description: "Protect your pets with timely anti-rabies vaccinations"
  },
  {
    icon: "mdi:food-apple",
    title: "Nutrition Counseling",
    description: "Personalized diet plans and nutritional guidance for pets"
  },
  {
    icon: "mdi:pill",
    title: "Pharmacy",
    description: "In-house pharmacy for medications, supplements, and pet care essentials"
  },
  {
    icon: "mdi:water",
    title: "Hydration & Wellness",
    description: "Guidance on proper hydration and overall wellness for pets"
  },
  {
    icon: "mdi:balloon",
    title: "Behavioral Enrichment",
    description: "Activities and tips to improve pets' mental and emotional health"
  },
  {
    icon: "mdi:basket",
    title: "Pet Supplies",
    description: "Quality food, toys, and accessories to keep your pets happy"
  },
  {
    icon: "mdi:medical-bag",
    title: "Parasite Control",
    description: "Flea, tick, and deworming treatments for pets"
  },
  {
    icon: "mdi:dog-service",
    title: "Pet Training & Obedience",
    description: "Training sessions to improve pets’ behavior and obedience"
  }
];


  const stats = [
    { number: "5,000+", label: "Pets Cared For" },
    { number: "98%", label: "Success Rate" },
    { number: "24/7", label: "Emergency Service" },
    { number: "50+", label: "Expert Staff" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 dark:from-gray-900 dark:to-blue-900/20">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 pt-24 md:pt-32 pb-16 md:pb-24">
        
        {/* Header Section */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="relative">
              <Icon 
                icon="mdi:paw" 
                className="text-2xl text-sky-500 animate-pulse" 
              />
            </div>
            <p className="text-sm font-medium text-sky-600 dark:text-sky-400 tracking-wide uppercase">
              Complete Pet Care
            </p>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            Our <span className="text-sky-500">Services</span>
          </h1>
          
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Comprehensive animal care services designed to keep your pets healthy, happy, and thriving. 
            From routine grooming to emergency care, we&apos;re here for every step of your pet&apos;s journey.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16 animate-fade-in-up">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300"
            >
              <div className="text-2xl lg:text-3xl font-bold text-sky-600 dark:text-sky-400 mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Main Services Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="group animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
            >
              <div className={`relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 ${service.bgColor} border border-gray-200 dark:border-gray-700`}>

                <div className="flex flex-col md:flex-row">
                  {/* Image Section */}
                  <div className="relative md:w-2/5 h-48 md:h-auto">
                    <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent z-10" />
                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
                      <Icon 
                        icon={service.icon} 
                        className={`text-6xl ${service.id === 1 ? 'text-amber-500' : service.id === 2 ? 'text-sky-500' : service.id === 3 ? 'text-emerald-500' : 'text-red-500'}`} 
                      />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="flex-1 p-6 md:p-8">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {service.title}
                      </h3>
                      <Icon 
                        icon="mdi:arrow-right" 
                        className={`text-xl transform transition-transform duration-300 ${
                          hoveredService === service.id ? 'translate-x-1' : ''
                        } ${
                          service.id === 1 ? 'text-amber-500' : 
                          service.id === 2 ? 'text-sky-500' : 
                          service.id === 3 ? 'text-emerald-500' : 'text-red-500'
                        }`} 
                      />
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="mb-6">
                      <div className="grid grid-cols-2 gap-2">
                        {service.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                            <Icon 
                              icon="mdi:check" 
                              className={`text-lg ${
                                service.id === 1 ? 'text-amber-500' : 
                                service.id === 2 ? 'text-sky-500' : 
                                service.id === 3 ? 'text-emerald-500' : 'text-red-500'
                              }`} 
                            />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA Button */}
                    <Link
                      href={service.link}
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300 transform hover:-translate-y-0.5 ${
                        service.id === 1 ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600' :
                        service.id === 2 ? 'bg-gradient-to-r from-sky-500 to-blue-500 hover:from-sky-600 hover:to-blue-600' :
                        service.id === 3 ? 'bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600' :
                        'bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600'
                      } shadow-lg hover:shadow-xl`}
                    >
                      Learn More
                      <Icon icon="mdi:arrow-right" width={16} height={16} />
                    </Link>
                  </div>
                </div>

                {/* Hover Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`} />
              </div>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div className="mb-20 animate-fade-in-up">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Additional Services
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Complete care for all your pet&apos;s needs with our specialized additional services
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <div 
                key={index}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700 text-center group"
              >
                <div className="p-3 bg-sky-100 dark:bg-sky-900/30 rounded-xl w-fit mx-auto mb-4 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                  <Icon icon={service.icon} className="text-sky-600 dark:text-sky-400 text-2xl group-hover:text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="animate-fade-in-up">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border border-gray-200 dark:border-gray-700">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Why Choose Animal Care Center?
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Trusted by thousands of pet owners for comprehensive, compassionate care
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="p-4 bg-sky-100 dark:bg-sky-900/30 rounded-2xl w-fit mx-auto mb-4">
                  <Icon icon="mdi:certificate" className="text-sky-600 dark:text-sky-400 text-3xl" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Certified Experts</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Licensed and experienced professionals dedicated to animal care
                </p>
              </div>
              
              <div className="text-center">
                <div className="p-4 bg-sky-100 dark:bg-sky-900/30 rounded-2xl w-fit mx-auto mb-4">
                  <Icon icon="mdi:medical-bag" className="text-sky-600 dark:text-sky-400 text-3xl" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Modern Equipment</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  State-of-the-art facilities with the latest medical technology
                </p>
              </div>
              
              <div className="text-center">
                <div className="p-4 bg-sky-100 dark:bg-sky-900/30 rounded-2xl w-fit mx-auto mb-4">
                  <Icon icon="mdi:heart" className="text-sky-600 dark:text-sky-400 text-3xl" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Compassionate Care</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Treating every pet with the love and attention they deserve
                </p>
              </div>

              <div className="text-center">
                <div className="p-4 bg-sky-100 dark:bg-sky-900/30 rounded-2xl w-fit mx-auto mb-4">
                  <Icon icon="mdi:clock" className="text-sky-600 dark:text-sky-400 text-3xl" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">24/7 Availability</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Always here when you need us, including emergencies
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center mt-16 animate-fade-in-up">
          <div className="bg-gradient-to-r from-sky-500 to-blue-500 rounded-3xl p-8 md:p-12 text-white shadow-2xl">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Care for Your Pet?
            </h2>
            <p className="text-sky-100 text-lg mb-8 max-w-2xl mx-auto">
              Schedule an appointment or visit our center today. Your pet&apos;s health and happiness are our top priority.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/book" 
                className="px-8 py-4 bg-white text-sky-600 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-200 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
              >
                <Icon icon="mdi:calendar" width={20} height={20} />
                Book Appointment
              </Link>
              <a 
                href="/contactus" 
                className="px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-sky-600 transition-all duration-200 flex items-center justify-center gap-3"
              >
                <Icon icon="mdi:phone" width={20} height={20} />
                Contact us
              </a>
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
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }
        
        .animate-fade-in-up:nth-child(1) { animation-delay: 0.1s; }
        .animate-fade-in-up:nth-child(2) { animation-delay: 0.2s; }
        .animate-fade-in-up:nth-child(3) { animation-delay: 0.3s; }
        .animate-fade-in-up:nth-child(4) { animation-delay: 0.4s; }
      `}</style>
    </div>
  );
}