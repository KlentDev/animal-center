"use client";

import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function PetGrooming() {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      icon: "mdi:shower",
      title: "Full Grooming Package",
      description:
        "Complete bath, blow-dry, haircut, nail trimming, ear cleaning, and teeth brushing",
      duration: "2-3 hours",
      price: "₱1,200 - ₱2,500",
      features: [
        "Bath with hypoallergenic shampoo",
        "Professional blow-dry",
        "Breed-specific haircut",
        "Nail trimming & filing",
        "Ear cleaning",
        "Teeth brushing",
        "Bow or bandana",
      ],
    },
    {
      icon: "mdi:content-cut",
      title: "Haircut & Styling",
      description:
        "Professional haircut and styling based on your pet's breed or your preferred style",
      duration: "1-2 hours",
      price: "₱800 - ₱1,800",
      features: [
        "Breed-specific styling",
        "Sanitary trim",
        "Face, paw, and tail trimming",
        "De-matting if needed",
        "Final brush-out",
      ],
    },
    {
      icon: "mdi:spa",
      title: "Spa Treatment",
      description:
        "Luxury spa experience with premium products and relaxing massage",
      duration: "2 hours",
      price: "₱1,500 - ₱3,000",
      features: [
        "Aromatherapy bath",
        "Conditioning treatment",
        "Paw balm application",
        "Relaxing massage",
        "Blueberry facial",
        "Coat shining spray",
      ],
    },
    {
      icon: "mdi:dog-side",
      title: "Basic Bath Package",
      description:
        "Perfect for regular maintenance between full grooming sessions",
      duration: "1 hour",
      price: "₱500 - ₱1,200",
      features: [
        "Thorough bathing",
        "Conditioning",
        "Blow-dry",
        "Nail trimming",
        "Ear cleaning",
        "Light brushing",
      ],
    },
  ];

  const groomingTips = [
    {
      icon: "mdi:clock-outline",
      title: "Regular Schedule",
      description: "Groom every 4-6 weeks to maintain coat health",
    },
    {
      icon: "mdi:brush",
      title: "Brush Regularly",
      description: "Daily brushing prevents matting and reduces shedding",
    },
    {
      icon: "mdi:ear-hearing",
      title: "Ear Care",
      description: "Regular ear checks prevent infections",
    },
    {
      icon: "mdi:paw",
      title: "Nail Maintenance",
      description: "Keep nails trimmed to prevent discomfort",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 pt-24 md:pt-32 pb-16 md:pb-24">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="flex justify-center items-center gap-3 mb-4">
            <Icon icon="mdi:spa" className="text-2xl text-sky-500" />
            <p className="text-sm font-semibold uppercase tracking-wide text-gray-600">
              Premium Grooming
            </p>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Pamper Your <span className="text-sky-500">Furry Friends</span>
          </h1>
          <p className="text-lg max-w-3xl mx-auto leading-relaxed text-gray-700">
            Stress-free baths, trims, and coat care by our experienced groomers.
            Gentle techniques and premium products to keep pets looking and
            feeling their best.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20 items-start">
          {/* Hero Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg self-start w-full h-[500px] md:h-[600px] lg:h-[700px]">
            <Image
              src="/images/services/1.png"
              alt="Professional Pet Grooming"
              fill
              style={{ objectFit: "cover", transform: "scale(1.05)" }}
              className="transition-transform duration-700 hover:scale-110"
              priority
            />

            {/* Optional Overlay Text */}
            <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
              <h3 className="text-2xl font-bold mb-2">
                Professional Pet Grooming
              </h3>
              <p className="text-sm">
                Pamper your pets with top-quality grooming services
              </p>
            </div>
          </div>

          {/* Services List */}
          <div className="flex flex-col justify-between h-full">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold mb-6">Our Grooming Services</h2>
              {services.map((service, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-2xl cursor-pointer transition-shadow duration-300 shadow hover:shadow-lg border ${
                    activeService === index
                      ? "border-yellow-400 bg-yellow-50"
                      : "border-gray-200 hover:border-sky-500"
                  } mb-4`}
                  onClick={() => setActiveService(index)}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-xl transition-colors ${
                        activeService === index
                          ? "bg-sky-500 text-white"
                          : "bg-sky-100 text-sky-500"
                      }`}
                    >
                      <Icon icon={service.icon} width={24} height={24} />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-semibold text-lg">
                          {service.title}
                        </h3>
                        <span className="font-bold text-sky-500">
                          {service.price}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {service.description}
                      </p>
                      <span className="text-xs flex items-center gap-1 text-gray-500">
                        <Icon icon="mdi:clock" /> {service.duration}
                      </span>

                      {/* Features */}
                      {activeService === index && (
                        <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-gray-700">
                          {service.features.map((f, i) => (
                            <li key={i} className="flex items-center gap-1">
                              <Icon icon="mdi:check" className="text-sky-500" />{" "}
                              {f}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Link
              href="/book"
              className="w-full mt-6 py-4 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-xl transition duration-300 flex items-center justify-center gap-2"
            >
              <Icon icon="mdi:calendar" width={20} height={20} />
              Book Grooming Session
            </Link>
          </div>
        </div>

        {/* Grooming Tips */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Pet Grooming Tips
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {groomingTips.map((tip, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition duration-300 text-center"
              >
                <div className="flex justify-center mb-4">
                  <Icon icon={tip.icon} className="text-sky-500 text-3xl" />
                </div>
                <h3 className="font-semibold mb-2">{tip.title}</h3>
                <p className="text-sm text-gray-600">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-center">Why Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              {
                icon: "mdi:shield-check",
                title: "Safety First",
                desc: "Certified groomers trained in pet first aid and stress-free handling techniques",
              },
              {
                icon: "mdi:leaf",
                title: "Natural Products",
                desc: "Hypoallergenic, organic shampoos and conditioners for sensitive skin",
              },
              {
                icon: "mdi:heart",
                title: "Individual Care",
                desc: "Personalized approach based on your pet's breed, age, and temperament",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition duration-300"
              >
                <div className="flex justify-center mb-4">
                  <Icon icon={item.icon} className="text-sky-500 text-3xl" />
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
