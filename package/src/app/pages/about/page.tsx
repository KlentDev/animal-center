"use client";

import { Icon } from '@iconify/react';
import Link from 'next/link';
import { useState } from 'react';

export default function AboutUsNowFull() {
  const [activeValue, setActiveValue] = useState(0);

  const values = [
    {
      icon: "mdi:heart",
      title: "Compassion",
      description: "We treat every animal with the love and care they deserve"
    },
    {
      icon: "mdi:shield-check",
      title: "Excellence",
      description: "Highest standards of medical care and professional service"
    },
    {
      icon: "mdi:handshake",
      title: "Trust",
      description: "Building lasting relationships with pets and their owners"
    },
    {
      icon: "mdi:lightbulb",
      title: "Innovation",
      description: "Continuous improvement in treatments and animal care"
    }
  ];

  const teamMembers = [
    {
      name: "Dr. Sarah Johnson",
      role: "Head Veterinarian",
      image: "/images/aboutUs/1.png",
      experience: "12+ years",
      specialty: "Emergency Care & Surgery"
    },
    {
      name: "Dr. Michael Chen",
      role: "Senior Veterinarian",
      image: "/images/aboutUs/2.png",
      experience: "8+ years",
      specialty: "Internal Medicine"
    },
    {
      name: "Dr. Emily Rodriguez",
      role: "Veterinarian",
      image: "/images/aboutUs/3.png",
      experience: "6+ years",
      specialty: "Dermatology & Wellness"
    },
    {
      name: "Maria Santos",
      role: "Clinic Manager",
      image: "/images/aboutUs/4.png",
      experience: "10+ years",
      specialty: "Patient Care Coordination"
    }
  ];

  const milestones = [
    { year: "2015", event: "Animal Care Center Founded" },
    { year: "2017", event: "Expanded to 24/7 Emergency Services" },
    { year: "2019", event: "Opened Modern Surgical Suite" },
    { year: "2021", event: "Launched Community Outreach Program" },
    { year: "2023", event: "10,000+ Pets Treated Milestone" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 dark:from-gray-900 dark:to-blue-900/20">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 pt-24 md:pt-32 pb-16 md:pb-24">
        
        {/* Header Section */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="relative">
              <Icon 
                icon="mdi:heart" 
                className="text-2xl text-sky-500 animate-pulse" 
              />
            </div>
            <p className="text-sm font-medium text-sky-600 dark:text-sky-400 tracking-wide uppercase">
              Our Story
            </p>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            About <span className="text-sky-500">Animal Care Center</span>
          </h1>
          
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            For over a decade, we&apos;ve been dedicated to providing exceptional veterinary care 
            with compassion, expertise, and unwavering commitment to animal welfare.
          </p>
        </div>

        {/* Mission & Vision Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div className="animate-slide-in-left">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
              <div className="p-4 bg-sky-100 dark:bg-sky-900/30 rounded-2xl w-fit mb-6">
                <Icon icon="mdi:target" className="text-sky-600 dark:text-sky-400 text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Our Mission
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                To provide comprehensive, compassionate veterinary care that enhances 
                the lives of animals and strengthens the bond between pets and their families. 
                We strive to be the trusted partner in your pet&apos;s health journey.
              </p>
              <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400">
                <Icon icon="mdi:star" className="text-lg" />
                <span className="font-semibold">Quality Care Guaranteed</span>
              </div>
            </div>
          </div>

          <div className="animate-slide-in-right">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
              <div className="p-4 bg-amber-100 dark:bg-amber-900/30 rounded-2xl w-fit mb-6">
                <Icon icon="mdi:eye" className="text-amber-600 dark:text-amber-400 text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Our Vision
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                To create a community where every animal receives the highest standard 
                of medical care, and where pet owners feel supported, educated, and 
                confident in their pet&apos;s healthcare decisions.
              </p>
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                <Icon icon="mdi:lightbulb" className="text-lg" />
                <span className="font-semibold">Innovative Animal Care</span>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20 animate-fade-in-up">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Our Values
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              The principles that guide everything we do at Animal Care Center
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div 
                key={index}
                className={`bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-2 ${
                  activeValue === index 
                    ? 'border-sky-500 bg-sky-50 dark:bg-sky-900/20' 
                    : 'border-gray-200 dark:border-gray-700'
                } cursor-pointer`}
                onClick={() => setActiveValue(index)}
              >
                <div className={`p-3 rounded-xl w-fit mb-4 transition-colors ${
                  activeValue === index 
                    ? 'bg-sky-500 text-white' 
                    : 'bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400'
                }`}>
                  <Icon icon={value.icon} className="text-2xl" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-lg">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-20 animate-fade-in-up">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Licensed professionals dedicated to providing the best care for your pets
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700 text-center group"
              >
                <div className="relative mb-4">
                  <div className="w-24 h-24 bg-gradient-to-br from-sky-400 to-blue-500 rounded-full mx-auto flex items-center justify-center text-white text-2xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="absolute inset-0 bg-sky-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                </div>
                
                <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-sky-600 dark:text-sky-400 text-sm font-medium mb-3">
                  {member.role}
                </p>
                
                <div className="space-y-2 text-xs text-gray-600 dark:text-gray-400">
                  <div className="flex items-center justify-center gap-2">
                    <Icon icon="mdi:clock" className="text-sky-500" />
                    <span>{member.experience} experience</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Icon icon="mdi:medical-bag" className="text-sky-500" />
                    <span>{member.specialty}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Section */}
        <div className="mb-20 animate-fade-in-up">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Our Journey
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Milestones in our commitment to animal care excellence
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-sky-200 dark:bg-sky-800 h-full"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div 
                  key={index}
                  className={`flex items-center w-full ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className="w-1/2 pr-8 pl-8">
                    <div className={`bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 ${
                      index % 2 === 0 ? 'text-right' : 'text-left'
                    }`}>
                      <div className="text-sky-600 dark:text-sky-400 font-bold text-lg mb-2">
                        {milestone.year}
                      </div>
                      <p className="text-gray-700 dark:text-gray-300">
                        {milestone.event}
                      </p>
                    </div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-sky-500 rounded-full border-4 border-white dark:border-gray-900 shadow-lg"></div>
                  </div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mb-20 animate-fade-in-up">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border border-gray-200 dark:border-gray-700">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-sky-600 dark:text-sky-400 mb-2">
                  10,000+
                </div>
                <div className="text-gray-600 dark:text-gray-300 font-medium">
                  Pets Treated
                </div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-sky-600 dark:text-sky-400 mb-2">
                  24/7
                </div>
                <div className="text-gray-600 dark:text-gray-300 font-medium">
                  Emergency Service
                </div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-sky-600 dark:text-sky-400 mb-2">
                  98%
                </div>
                <div className="text-gray-600 dark:text-gray-300 font-medium">
                  Success Rate
                </div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-sky-600 dark:text-sky-400 mb-2">
                  15+
                </div>
                <div className="text-gray-600 dark:text-gray-300 font-medium">
                  Years Experience
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="animate-fade-in-up">
          <div className="bg-gradient-to-r from-sky-500 to-blue-500 rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Experience Our Care?
            </h2>
            <p className="text-sky-100 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of pet owners who trust us with their furry family members. 
              Schedule your appointment today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/book" 
                className="px-8 py-4 bg-white text-sky-600 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-200 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
              >
                <Icon icon="mdi:calendar" width={20} height={20} />
                Book Appointment
              </Link>
              <Link 
                href="/contact" 
                className="px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-sky-600 transition-all duration-200 flex items-center justify-center gap-3"
              >
                <Icon icon="mdi:phone" width={20} height={20} />
                Contact Us
              </Link>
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
      `}</style>
    </div>
  );
}