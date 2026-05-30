"use client";

import { Icon } from "@iconify/react";
import Image from "next/image";
import { useState } from "react";

export default function VeterinaryCare() {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      icon: "mdi:stethoscope",
      title: "Comprehensive Checkups",
      description:
        "Thorough physical examinations and health assessments for pets of all ages",
      duration: "30-45 minutes",
      price: "₱800 - ₱1,500",
      features: [
        "Complete physical exam",
        "Weight and vital signs",
        "Dental assessment",
        "Coat and skin evaluation",
        "Joint and mobility check",
        "Personalized health plan",
      ],
    },
    {
      icon: "mdi:microscope",
      title: "Diagnostic Services",
      description:
        "Advanced laboratory testing and imaging for accurate diagnosis and treatment",
      duration: "Varies by test",
      price: "₱500 - ₱3,000",
      features: [
        "Blood tests & urinalysis",
        "X-ray and ultrasound",
        "Parasite screening",
        "Allergy testing",
        "Biochemistry profiles",
        "Rapid test results",
      ],
    },
    {
      icon: "mdi:needle",
      title: "Vaccination Programs",
      description:
        "Essential vaccinations tailored to your pet's age, lifestyle, and risk factors",
      duration: "20-30 minutes",
      price: "₱400 - ₱1,200",
      features: [
        "Core vaccinations",
        "Non-core vaccines",
        "Kitten/puppy series",
        "Annual boosters",
        "Rabies vaccination",
        "Health certificate",
      ],
    },
    {
      icon: "mdi:heart-pulse",
      title: "Health Monitoring",
      description:
        "Ongoing health management for chronic conditions and senior pet care",
      duration: "15-30 minutes",
      price: "₱600 - ₱1,000",
      features: [
        "Chronic disease management",
        "Senior wellness checks",
        "Weight management",
        "Nutrition counseling",
        "Medication management",
        "Progress tracking",
      ],
    },
  ];

  const vetTips = [
    {
      icon: "mdi:calendar-clock",
      title: "Regular Checkups",
      description:
        "Annual wellness exams help detect issues early and maintain optimal health",
    },
    {
      icon: "mdi:shield-check",
      title: "Vaccination Schedule",
      description:
        "Keep vaccinations up to date to protect against preventable diseases",
    },
    {
      icon: "mdi:food",
      title: "Proper Nutrition",
      description:
        "Balanced diet tailored to your pet's age, breed, and health condition",
    },
    {
      icon: "mdi:run",
      title: "Exercise & Activity",
      description:
        "Regular exercise maintains healthy weight and supports joint health",
    },
  ];

  const emergencyServices = [
    {
      icon: "mdi:alert",
      title: "Emergency Care",
      description: "24/7 emergency services for critical situations",
      available: "24/7",
    },
    {
      icon: "mdi:phone",
      title: "Telemedicine",
      description: "Virtual consultations for non-emergency concerns",
      available: "8AM-8PM",
    },
    {
      icon: "mdi:hospital",
      title: "Surgical Services",
      description: "Safe surgical procedures with modern anesthesia monitoring",
      available: "By appointment",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 dark:from-gray-900 dark:to-blue-900/20 text-gray-900 dark:text-white">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 pt-24 md:pt-32 pb-16 md:pb-24">
        {/* Header Section */}
        <div className="mb-16 text-center animate-fade-in-up">
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="relative">
              <Icon
                icon="mdi:medical-bag"
                className="text-2xl text-sky-500 animate-pulse"
              />
            </div>
            <p className="text-sm font-medium text-sky-600 dark:text-sky-400 tracking-wide uppercase">
              Professional Care
            </p>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Expert <span className="text-sky-500">Veterinary Care</span>
          </h1>

          <p className="text-lg max-w-3xl mx-auto leading-relaxed text-gray-600 dark:text-gray-300">
            Professional checkups, diagnostics, vaccinations, and health
            monitoring from licensed vets. Your pet&apos;s health and wellbeing
            are our top priority.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20 items-stretch">
          {/* Left: Hero Image */}
          <div className="relative group">
            <div className="absolute -inset-4 rounded-3xl blur-lg opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>

            <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
              {/* Image */}
              <div className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden rounded-2xl">
                <Image
                  src="/images/services/2.png"
                  alt="Expert Veterinary Team"
                  fill
                  style={{ objectFit: "cover", transform: "scale(1.1)" }}
                  className="transition-transform duration-700 hover:scale-105"
                />

                {/* Overlay Text */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
                  <h3 className="text-2xl font-bold mb-2">
                    Expert Veterinary Team
                  </h3>
                  <p className="text-sm">
                    Licensed professionals dedicated to your pet&apos;s health
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Services List */}
          <div className="sticky top-8 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-8">
                Our Veterinary Services
              </h2>
              <div className="space-y-4">
                {services.map((service, index) => (
                  <div
                    key={index}
                    className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border-2 ${
                      activeService === index
                        ? "border-sky-500 bg-sky-50 dark:bg-sky-900/20 shadow-lg transform -translate-y-1"
                        : "border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 hover:border-sky-300"
                    }`}
                    onClick={() => setActiveService(index)}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-3 rounded-xl transition-colors ${
                          activeService === index
                            ? "bg-sky-500 text-white"
                            : "bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400"
                        }`}
                      >
                        <Icon icon={service.icon} width={24} height={24} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold text-lg">
                            {service.title}
                          </h3>
                          <span className="text-sky-600 dark:text-sky-400 font-bold text-sm">
                            {service.price}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                          {service.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <Icon icon="mdi:clock" width={16} height={16} />
                            {service.duration}
                          </span>
                        </div>

                        {activeService === index && (
                          <div className="mt-4 animate-fade-in">
                            <ul className="grid grid-cols-2 gap-2 text-sm">
                              {service.features.map((feature, i) => (
                                <li
                                  key={i}
                                  className="flex items-center gap-2 text-gray-600 dark:text-gray-300"
                                >
                                  <Icon
                                    icon="mdi:check"
                                    className="text-sky-500 text-lg"
                                  />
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
            </div>

            <a
              href="/book"
              className="w-full mt-6 px-8 py-4 bg-gradient-to-r from-sky-500 to-blue-500 hover:from-sky-600 hover:to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-3 text-center"
            >
              <Icon icon="mdi:calendar" width={20} height={20} />
              Schedule Vet Visit
            </a>
          </div>
        </div>

        {/* Health Tips Section */}
        <div className="mb-16 animate-fade-in-up">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Pet Health Tips</h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Keep your pet healthy and happy with these expert recommendations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {vetTips.map((tip, index) => (
              <div
                key={index}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700 text-center"
              >
                <div className="p-3 bg-sky-100 dark:bg-sky-900/30 rounded-xl w-fit mx-auto mb-4">
                  <Icon
                    icon={tip.icon}
                    className="text-sky-600 dark:text-sky-400 text-2xl"
                  />
                </div>
                <h3 className="font-semibold mb-2">{tip.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {tip.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Services Section */}
        <div className="mb-16 animate-fade-in-up">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Additional Services</h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Comprehensive care for all your pet&apos;s medical needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {emergencyServices.map((service, index) => (
              <div
                key={index}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 text-center"
              >
                <div className="p-4 bg-sky-100 dark:bg-sky-900/30 rounded-2xl w-fit mx-auto mb-4">
                  <Icon
                    icon={service.icon}
                    className="text-sky-600 dark:text-sky-400 text-3xl"
                  />
                </div>
                <h3 className="font-bold text-lg mb-2">{service.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  {service.description}
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-sky-600 dark:text-sky-400 font-medium">
                  <Icon icon="mdi:clock-outline" width={16} height={16} />
                  Available: {service.available}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="animate-fade-in-up">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border border-gray-200 dark:border-gray-700">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="p-4 bg-sky-100 dark:bg-sky-900/30 rounded-2xl w-fit mx-auto mb-4">
                  <Icon
                    icon="mdi:doctor"
                    className="text-sky-600 dark:text-sky-400 text-3xl"
                  />
                </div>
                <h3 className="font-bold mb-2">Expert Veterinarians</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Licensed professionals with years of experience in animal
                  healthcare
                </p>
              </div>

              <div>
                <div className="p-4 bg-sky-100 dark:bg-sky-900/30 rounded-2xl w-fit mx-auto mb-4">
                  <Icon
                    icon="mdi:medical-cotton-swab"
                    className="text-sky-600 dark:text-sky-400 text-3xl"
                  />
                </div>
                <h3 className="font-bold mb-2">Modern Equipment</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  State-of-the-art diagnostic tools for accurate assessments and
                  treatments
                </p>
              </div>

              <div>
                <div className="p-4 bg-sky-100 dark:bg-sky-900/30 rounded-2xl w-fit mx-auto mb-4">
                  <Icon
                    icon="mdi:heart"
                    className="text-sky-600 dark:text-sky-400 text-3xl"
                  />
                </div>
                <h3 className="font-bold mb-2">Compassionate Care</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Gentle approach that prioritizes your pet&apos;s comfort and
                  wellbeing
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animations */}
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
