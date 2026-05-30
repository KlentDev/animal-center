"use client";

import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function AdoptionCenter() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const adoptionBenefits = [
    {
      icon: "mdi:heart",
      title: "Save a Life",
      description:
        "Give a second chance to homeless animals and reduce euthanasia rates in shelters",
    },
    {
      icon: "mdi:currency-usd",
      title: "Cost Effective",
      description:
        "Adoption fees are typically much lower than buying from breeders or pet stores",
    },
    {
      icon: "mdi:medical-bag",
      title: "Health Ready",
      description:
        "Most adopted pets are already vaccinated, spayed/neutered, and microchipped",
    },
    {
      icon: "mdi:emoticon-happy",
      title: "Instant Companion",
      description:
        "Experience unconditional love and companionship from your new furry friend",
    },
  ];

  const adoptionTips = [
    {
      icon: "mdi:clock",
      title: "Be Patient",
      description:
        "Allow time for your new pet to adjust to their new environment and family",
    },
    {
      icon: "mdi:home",
      title: "Pet-proof Home",
      description:
        "Secure hazardous areas and remove toxic plants before bringing your pet home",
    },
    {
      icon: "mdi:food",
      title: "Quality Nutrition",
      description:
        "Provide age-appropriate, high-quality food and fresh water at all times",
    },
    {
      icon: "mdi:heart-pulse",
      title: "Regular Vet Care",
      description:
        "Schedule wellness exams and keep up with vaccinations and preventive care",
    },
  ];

  const adoptionProcess = [
    {
      step: "01",
      title: "Browse Pets",
      description:
        "View our available pets online or visit our center to meet them in person",
      icon: "mdi:magnify",
    },
    {
      step: "02",
      title: "Apply to Adopt",
      description:
        "Complete our adoption application form and provide necessary documents",
      icon: "mdi:form",
    },
    {
      step: "03",
      title: "Meet & Greet",
      description:
        "Schedule a meeting with your chosen pet to ensure compatibility",
      icon: "mdi:handshake",
    },
    {
      step: "04",
      title: "Home Check",
      description:
        "Virtual or in-person home visit to ensure a safe environment",
      icon: "mdi:home-check",
    },
    {
      step: "05",
      title: "Finalize Adoption",
      description:
        "Complete paperwork, pay adoption fee, and bring your new friend home!",
      icon: "mdi:heart",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 dark:from-gray-900 dark:to-blue-900/20 text-gray-900 dark:text-white">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 pt-24 md:pt-32 pb-16 md:pb-24">
        {/* Header */}
        <div className="mb-16 text-center animate-fade-in-up">
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="relative">
              <Icon
                icon="mdi:home-heart"
                className="text-2xl text-sky-500 animate-pulse"
              />
            </div>
            <p className="text-sm font-medium text-sky-600 dark:text-sky-400 tracking-wide uppercase">
              Find Your Forever Friend
            </p>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Change a Life—<span className="text-sky-500">Adopt a Pet</span>
          </h1>

          <p className="text-lg max-w-3xl mx-auto leading-relaxed text-gray-600 dark:text-gray-300">
            Open your heart and home to a loving companion. Every adoption saves
            a life and creates space for another animal in need.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20 items-start">
          {/* Left: Hero Image */}
          <div className="relative group">
            <div className="absolute -inset-4 rounded-3xl blur-lg opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>

            <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
              {/* Image */}
              <div className="relative w-full h-[500px] md:h-[600px] lg:h-[560px] overflow-hidden rounded-2xl">
                <Image
                  src="/images/services/3.png"
                  alt="Expert Veterinary Team"
                  fill
                  style={{ objectFit: "cover" }} // Removed transform scale
                  className="transition-transform duration-700 hover:scale-105" // Optional hover zoom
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
          {/* Info & Benefits */}
          <div className="animate-slide-in-right space-y-6">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <h2 className="text-3xl font-bold mb-6 text-sky-600 dark:text-sky-400">
                Why Choose Adoption?
              </h2>
              <div className="grid gap-4">
                {adoptionBenefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-3 rounded-xl hover:bg-sky-50 dark:hover:bg-sky-900/20 transition-all duration-300"
                  >
                    <div className="p-2 bg-sky-100 dark:bg-sky-900/30 rounded-lg">
                      <Icon
                        icon={benefit.icon}
                        className="text-sky-600 dark:text-sky-400 text-xl"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-sky-500/10 rounded-xl p-4 text-center border border-sky-200 dark:border-sky-800">
                <div className="text-2xl font-bold text-sky-600 dark:text-sky-400">
                  500+
                </div>
                <div className="text-sm text-sky-700 dark:text-sky-300">
                  Pets Adopted
                </div>
              </div>
              <div className="bg-sky-500/10 rounded-xl p-4 text-center border border-sky-200 dark:border-sky-800">
                <div className="text-2xl font-bold text-sky-600 dark:text-sky-400">
                  98%
                </div>
                <div className="text-sm text-sky-700 dark:text-sky-300">
                  Success Rate
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <Link
              href="/adopt"
              className="block w-full mt-6 px-8 py-4 bg-gradient-to-r from-sky-500 to-blue-500 hover:from-sky-600 hover:to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-3 group"
            >
              <Icon
                icon="mdi:home-heart"
                width={20}
                height={20}
                className="group-hover:scale-110 transition-transform duration-200"
              />
              Start Your Adoption Journey
            </Link>
          </div>
        </div>

        {/* Adoption Process */}
        <div className="mb-20 animate-fade-in-up">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Our Adoption Process
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Simple steps to bring your new best friend home. We&apos;re here
              to guide you every step of the way.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {adoptionProcess.map((step, index) => (
              <div
                key={index}
                className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700 text-center group"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div
                  className={`p-3 rounded-xl w-fit mx-auto mb-4 transition-colors ${
                    hoveredCard === index
                      ? "bg-sky-500 text-white"
                      : "bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400"
                  }`}
                >
                  <Icon icon={step.icon} className="text-2xl" />
                </div>
                <div className="text-sm font-bold text-sky-600 dark:text-sky-400 mb-2">
                  {step.step}
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-3 text-lg">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  {step.description}
                </p>
                {index < adoptionProcess.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-2 w-4 h-0.5 bg-sky-300 dark:bg-sky-600 transform -translate-y-1/2" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Adoption Tips */}
        <div className="mb-20 animate-fade-in-up">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Preparing for Adoption
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Get ready to welcome your new family member with these essential
              tips
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {adoptionTips.map((tip, index) => (
              <div
                key={index}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700 text-center group"
              >
                <div className="p-3 bg-sky-100 dark:bg-sky-900/30 rounded-xl w-fit mx-auto mb-4 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                  <Icon
                    icon={tip.icon}
                    className="text-sky-600 dark:text-sky-400 text-2xl group-hover:text-white"
                  />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  {tip.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {tip.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Global animations */}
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
